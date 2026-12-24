"""Batch-generate Hindi pronunciation WAV files for all 30 Mudra classes."""

from __future__ import annotations

import json
import os
from pathlib import Path

import soundfile as sf
import torch

if not hasattr(torch.jit, "script"):
    torch.jit.script = lambda fn, *args, **kwargs: fn

from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "pronunciation_data" / "mudras.json"
OUT_DIR = BASE_DIR / "generated"
OUT_DIR.mkdir(parents=True, exist_ok=True)

MODEL_ID = "ai4bharat/indic-parler-tts"
VOICE_DESCRIPTION = (
    "Rohit's voice is clear, natural, and moderately paced, "
    "with expressive classical pronunciation and very little background noise."
)


def main() -> None:
    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    device = "cuda:0" if torch.cuda.is_available() else "cpu"
    hf_token = os.getenv("HF_TOKEN") or os.getenv("HUGGINGFACE_HUB_TOKEN")

    print(f"Loading {MODEL_ID} on {device}...")
    model = ParlerTTSForConditionalGeneration.from_pretrained(MODEL_ID, token=hf_token).to(device)
    tokenizer = AutoTokenizer.from_pretrained(MODEL_ID, token=hf_token)
    desc_tokenizer = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path, token=hf_token)

    desc_ids = desc_tokenizer(VOICE_DESCRIPTION, return_tensors="pt").input_ids.to(device)

    for idx, rec in enumerate(records, start=1):
        out_path = OUT_DIR / rec["audioFilename"]
        if out_path.exists():
            print(f"[{idx}/30] Skipping {rec['id']} ({rec['audioFilename']} already exists)")
            rec["status"] = "generated"
            continue

        print(f"[{idx}/30] Generating {rec['id']} -> {rec['hindiText']} ({rec['audioFilename']})...")
        prompt_ids = tokenizer(rec["hindiText"], return_tensors="pt").input_ids.to(device)
        with torch.no_grad():
            generation = model.generate(input_ids=desc_ids, prompt_input_ids=prompt_ids)

        audio_arr = generation.cpu().numpy().squeeze()
        sf.write(str(out_path), audio_arr, model.config.sampling_rate)
        rec["status"] = "generated"
        DATA_PATH.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    DATA_PATH.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Done! All WAV files saved to {OUT_DIR}")


if __name__ == "__main__":
    main()
