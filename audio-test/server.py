"""Isolated Indic Parler-TTS Voice Studio backend for MudraAI."""

from __future__ import annotations

import json
import os
import re
import shutil
import time
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
GENERATED_DIR = BASE_DIR / "generated"
EXPERIMENTS_DIR = BASE_DIR / "experiments"
BACKUPS_DIR = BASE_DIR / "backups"
DATA_PATH = BASE_DIR / "pronunciation_data" / "mudras.json"

GENERATED_DIR.mkdir(parents=True, exist_ok=True)
EXPERIMENTS_DIR.mkdir(parents=True, exist_ok=True)
BACKUPS_DIR.mkdir(parents=True, exist_ok=True)

MODEL_ID = "ai4bharat/indic-parler-tts"

app = FastAPI(title="Mudra | Voice Studio (Experimental)", version="0.2.0")
app.mount("/generated", StaticFiles(directory=str(GENERATED_DIR)), name="generated")
app.mount("/experiments", StaticFiles(directory=str(EXPERIMENTS_DIR)), name="experiments")

_model = None
_tokenizer = None
_description_tokenizer = None
_device = "cpu"
_load_error: Optional[str] = None


def _load_model() -> None:
    global _model, _tokenizer, _description_tokenizer, _device, _load_error
    if _model is not None:
        return

    try:
        import torch

        if not hasattr(torch.jit, "script"):
            torch.jit.script = lambda fn, *args, **kwargs: fn

        from parler_tts import ParlerTTSForConditionalGeneration
        from transformers import AutoTokenizer

        _device = "cuda:0" if torch.cuda.is_available() else "cpu"
        hf_token = os.getenv("HF_TOKEN") or os.getenv("HUGGINGFACE_HUB_TOKEN")

        _model = ParlerTTSForConditionalGeneration.from_pretrained(
            MODEL_ID,
            token=hf_token,
        ).to(_device)
        _tokenizer = AutoTokenizer.from_pretrained(MODEL_ID, token=hf_token)
        _description_tokenizer = AutoTokenizer.from_pretrained(
            _model.config.text_encoder._name_or_path,
            token=hf_token,
        )
        _load_error = None
    except Exception as exc:
        _load_error = f"{type(exc).__name__}: {exc}"
        _model = None


def _synthesize_to_file(text: str, description: str, out_path: Path) -> None:
    _load_model()
    if _model is None or _tokenizer is None or _description_tokenizer is None:
        raise HTTPException(
            status_code=503,
            detail=f"Failed to load '{MODEL_ID}': {_load_error or 'Unknown error'}",
        )

    import soundfile as sf
    import torch

    input_ids = _description_tokenizer(description, return_tensors="pt").input_ids.to(_device)
    prompt_input_ids = _tokenizer(text, return_tensors="pt").input_ids.to(_device)

    with torch.no_grad():
        generation = _model.generate(
            input_ids=input_ids,
            prompt_input_ids=prompt_input_ids,
        )

    audio_arr = generation.cpu().numpy().squeeze()
    sf.write(str(out_path), audio_arr, _model.config.sampling_rate)


class GenerateRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=200)
    pronunciation_guide: Optional[str] = Field(default=None, max_length=200)
    language: str = Field(..., min_length=1)
    speaker: str = Field(..., min_length=1)
    description: str = Field(..., min_length=1, max_length=1000)
    variant: str = Field(default="custom", max_length=40)


class ApproveRequest(BaseModel):
    id: str = Field(..., min_length=1)
    experiment_filename: str = Field(..., min_length=1)
    tts_input: str = Field(..., min_length=1, max_length=200)
    tts_language: str = Field(..., min_length=1)
    tts_speaker: str = Field(..., min_length=1)
    tts_description: str = Field(..., min_length=1, max_length=1000)
    force: bool = False


@app.get("/")
def serve_ui():
    return FileResponse(BASE_DIR / "index.html")


@app.get("/api/health")
def health():
    return {
        "status": "ok" if _load_error is None else "error",
        "model_loaded": _model is not None,
        "device": _device,
        "error": _load_error,
    }


@app.get("/api/mudras")
def list_mudras():
    if not DATA_PATH.exists():
        raise HTTPException(status_code=404, detail="mudras.json not found")
    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    for r in records:
        r["hasGenerated"] = (GENERATED_DIR / r["audioFilename"]).exists()
    return records


@app.post("/api/generate")
def generate_audio(req: GenerateRequest):
    try:
        prompt_text = req.text.strip()
        desc_text = req.description.strip()
        guide = (req.pronunciation_guide or "").strip()
        if guide:
            desc_text = f"{desc_text} Pronounce clearly with syllable emphasis: {guide}."

        safe_name = re.sub(r"[^a-zA-Z0-9_-]+", "_", req.variant.lower()).strip("_") or "exp"
        safe_speaker = re.sub(r"[^a-zA-Z0-9_-]+", "_", req.speaker.lower()).strip("_")
        filename = f"{safe_name}_{safe_speaker}_{int(time.time())}.wav"
        out_path = EXPERIMENTS_DIR / filename

        _synthesize_to_file(prompt_text, desc_text, out_path)

        return {
            "filename": filename,
            "url": f"/experiments/{filename}",
            "text": prompt_text,
            "language": req.language,
            "speaker": req.speaker,
            "description": desc_text,
            "variant": req.variant,
            "device": _device,
        }
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Audio generation failed: {type(exc).__name__}: {exc}",
        ) from exc


@app.post("/api/approve")
def approve_recording(req: ApproveRequest):
    import soundfile as sf

    src_path = EXPERIMENTS_DIR / req.experiment_filename
    if not src_path.exists():
        raise HTTPException(status_code=404, detail="Staged WAV file not found.")

    try:
        info = sf.info(str(src_path))
        if info.frames <= 0:
            raise ValueError("WAV file has 0 frames")
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid WAV file: {exc}") from exc

    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    target = next((r for r in records if r["id"] == req.id), None)
    if target is None:
        raise HTTPException(status_code=404, detail=f"Mudra '{req.id}' not found.")

    dest_path = GENERATED_DIR / target["audioFilename"]
    backup_name = None
    if dest_path.exists():
        backup_name = f"{dest_path.stem}_backup_{int(time.time())}{dest_path.suffix}"
        shutil.copy2(dest_path, BACKUPS_DIR / backup_name)

    shutil.copy2(src_path, dest_path)

    target["ttsInput"] = req.tts_input.strip()
    target["ttsLanguage"] = req.tts_language.strip()
    target["ttsSpeaker"] = req.tts_speaker.strip()
    target["ttsDescription"] = req.tts_description.strip()
    target["status"] = "approved"

    DATA_PATH.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    return {
        "status": "approved",
        "id": target["id"],
        "audioFilename": target["audioFilename"],
        "backupFilename": backup_name,
        "url": f"/generated/{target['audioFilename']}?t={int(time.time())}",
    }
