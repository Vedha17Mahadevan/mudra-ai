# Mudra | Voice Studio (Experimental)

An isolated playground for testing **AI4Bharat's Indic Parler-TTS** (`ai4bharat/indic-parler-tts`) pronunciation of Indian classical dance Hasta names.

## 1. Install Dependencies

Create and activate an isolated Python virtual environment inside `audio-test/` (recommended so it does not affect the main `MudraAI/.venv`):

```powershell
cd audio-test
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

> **Note:** `parler-tts` is installed from GitHub (`git+https://github.com/huggingface/parler-tts.git`) and requires `git` to be available on your PATH.

## 2. Hugging Face Authentication (if required)

If `ai4bharat/indic-parler-tts` requires authentication or gated access, set your Hugging Face token before starting the server:

```powershell
$env:HF_TOKEN="your_huggingface_token_here"
```

## 3. Start the Backend & Interface

From inside `audio-test/`:

```powershell
uvicorn server:app --host 0.0.0.0 --port 8010
```

Then open **http://localhost:8010** in your browser.

*(This uses port `8010` so it does not conflict with the main Mudra backend on `8000` or frontend on `5173`.)*

## 4. Usage

1. Enter any Hasta name or click a quick-select pill (`Pataka`, `Tripataka`, `Katakamukha`, `Kangula`, `Tamrachuda`).
2. Choose a **Language** (`Sanskrit`, `Malayalam`, `Tamil`, `Hindi`, `English`).
3. Choose a **Speaker** supported by that language (defaults to `Aryan` for `Sanskrit`).
4. Optionally edit the **Voice Description** and click **Generate Audio**.
5. Play, replay, or download the generated `.wav` file.

## 5. Generated WAV Storage

All generated audio files are saved inside:

```
audio-test/generated/
```

## 6. GPU & CPU Requirements

- **GPU (Recommended):** CUDA-enabled GPU with ~4+ GB VRAM for fast inference.
- **CPU Fallback:** Automatically falls back to `cpu` if CUDA is unavailable (first model load and generation will be slower).
