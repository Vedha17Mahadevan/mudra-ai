# Mudra — AI-Powered Indian Classical Dance Learning Platform

**The Language of Hands. The Heritage of Dance.**

Mudra is an AI-assisted educational platform designed to bridge Indian classical dance traditions and modern computer vision. It pairs structured cultural knowledge of traditional hand gestures (*hastas* / *mudras*) with real-time, webcam-based gesture recognition.

---

## Table of Contents

1. [Project Identity & Vision](#project-identity--vision)
2. [Current Features](#current-features)
3. [Technology Stack](#technology-stack)
4. [How the Recognition System Works](#how-the-recognition-system-works)
5. [Model Evaluation & Limitations](#model-evaluation--limitations)
6. [Project Architecture](#project-architecture)
7. [Installation & Local Setup](#installation--local-setup)
8. [Deployment Overview (Planned)](#deployment-overview-planned)
9. [Privacy & Responsible Use](#privacy--responsible-use)
10. [Roadmap](#roadmap)
11. [Acknowledgements & Motivation](#acknowledgements--motivation)

---

## Project Identity & Vision

Mudra is not merely a gesture-recognition demo; it is designed as a digital knowledge archive and interactive practice companion for Indian classical dance.

- **Current Focus (MVP):** Bharatanatyam — **Asamyutha Hastas** (single-hand gestures).
- **Long-Term Vision:** Expand to **Samyutha Hastas** (double-hand gestures) and additional Indian classical dance traditions including **Mohiniyattam**, **Kuchipudi**, and **Odissi**, alongside richer cultural and practitioner-verified educational resources.

---

## Current Features

### Available Now
- **Homepage & Heritage Overview** (`HomePage.jsx`): Introduces Mudra, the cultural distinction between *hastas* and *mudras*, classical treatises (*Natya Shastra*, *Abhinaya Darpana*, *Abhinavabharati*), and two interactive entry points.
- **Explore Dance Forms** (`DanceFormsPage.jsx`): Presents Bharatanatyam (Available) alongside Mohiniyattam, Kuchipudi, and Odissi (Coming Soon).
- **Bharatanatyam Module** (`BharatanatyamPage.jsx`): Editorial overview with access to **Asamyutha Hastas** (Available) and **Samyutha Hastas** (Coming Soon).
- **Asamyutha Hasta Library** (`MudraLibraryPage.jsx`, `MudraCard.jsx`): Searchable, alphabetically filterable (`All`, `A–F`, `G–L`, `M–R`, `S–Z`) gallery of all 30 supported model classes with reference images, English meanings, emojis, and Indian English (`en-IN`) speech-synthesis pronunciation.
- **Individual Mudra Learning & Practice Pages** (`MudraDetailPage.jsx`): Two-column workspace displaying reference imagery, canonical *Abhinayadarpana* metadata (`asamyuta_hastas_bharatanatyam.json`), a Practice Guide, and target-specific live camera feedback (green match, red mismatch, amber uncertain).
- **Identify a Mudra** (`IdentifyMudraPanel.jsx`): Open-camera recognition across all 30 supported classes with a live sorted confidence list, brief visual confirmation overlay, and an **Auto Voice: ON/OFF** pronunciation toggle.

### Planned / Under Development
- Samyutha Hastas (double-hand gestures)
- Mohiniyattam, Kuchipudi, and Odissi modules
- Practitioner-verified phonetic pronunciations and recorded audio

---

## Technology Stack

- **Frontend:** React 19, Vite 8, TailwindCSS 4, Lucide React (`frontend/package.json`)
- **Backend:** Python, FastAPI, Uvicorn, `python-multipart` (`backend/requirements.txt`)
- **Computer Vision:** MediaPipe Hand Landmarker (`models/hand_landmarker.task`), OpenCV (`opencv-python`)
- **Machine Learning:** Scikit-learn RBF-kernel Support Vector Machine (`SVC(kernel="rbf", C=10.0, gamma="scale", probability=True)`), `joblib`, NumPy, Pandas

---

## How the Recognition System Works

```text
Webcam Frame (480×360 JPEG)
  → FastAPI (/predict)
  → MediaPipe Hand Landmarker (21 3D landmarks)
  → One Euro Filter (adaptive temporal smoothing)
  → Wrist-Centered & Palm-Scaled Normalization
  → 87 Engineered Features (60 coords + 15 joint angles + 12 distances)
  → Trained SVM (RBF) Classifier (30 classes)
  → Weighted Temporal Voting & UI Feedback
```

1. **Hand Detection & Smoothing:** MediaPipe extracts 21 3D hand landmarks; `LandmarkOneEuroFilter` (`backend/services/one_euro_filter.py`) smooths jitter before normalization.
2. **Feature Engineering:** `scripts/feature_engineering.py` computes an **87-dimensional** scale- and translation-invariant vector (60 normalized coordinates, 15 finger joint angles, 5 fingertip-to-wrist distances, 4 thumb-to-fingertip distances, and 3 adjacent fingertip distances).
3. **Classification & Stabilization:** The SVM outputs calibrated probabilities across all 30 classes; `CompactCameraPanel.jsx` applies a rolling weighted temporal vote to prevent frame-to-frame flickering.

---

## Model Evaluation & Limitations

Evaluated on the untouched held-out **Kokul1984 Bharatanatyam Asamyutha Hasta** test set (`963` detected test samples across `30` classes from `dataset/landmarks/testing_landmarks.csv`):

| Metric | Result |
| --- | ---: |
| **Overall Accuracy** | **91.07%** (`877 / 963`) |
| **Balanced Accuracy** | **90.63%** |
| **Macro F1-Score** | **90.62%** |
| **Top-2 Accuracy** | **97.72%** |

Detailed reports and confusion matrices are available in:
- [Pre-Launch Evaluation Report](docs/pre_launch_evaluation/pre_launch_evaluation_report.md)
- [Extended ML Metrics Report](docs/pre_launch_evaluation/extended_metrics_report.md)

**Important Limitations:**
- These metrics are measured on static studio images (uniform beige background, single subject) and **do not guarantee equivalent live webcam accuracy**.
- Visually similar mudras with converging or curled fingers (e.g., `21-Kangula`, `23-Chathura`, `24-Bhramara`, `28-Mukula`) show higher confusion rates.
- Live recognition depends on lighting, background contrast, camera angle, and individual hand proportions.

---

## Project Architecture

```mermaid
flowchart LR
    A[React + Vite Frontend] -->|480x360 JPEG POST /predict| B[FastAPI Backend]
    B --> C[MediaPipe Hand Landmarker]
    C --> D[One Euro Filter + Normalization]
    D --> E[87-Feature Pipeline]
    E --> F[Trained SVM Model]
    F -->|30-Class Probabilities + Landmarks| A
```

```text
Mudra/
├── frontend/                   # React + Vite + TailwindCSS application
│   ├── public/                 # Static images and 30 mudra reference photos
│   └── src/
│       ├── components/         # UI pages, camera panel, and heritage components
│       ├── data/               # asamyuta_hastas_bharatanatyam.json & mudras.json
│       └── utils/              # hastaData.js (30-to-28 mapping) & pronunciation.js
├── backend/                    # FastAPI server
│   ├── main.py                 # /health and /predict endpoints + CORS
│   ├── requirements.txt
│   └── services/               # hand_detector.py, mudra_predictor.py, one_euro_filter.py
├── dataset/                    # Raw Kokul1984 dataset & extracted landmark CSVs
├── docs/                       # Dataset profile, model evaluation & pre-launch reports
├── models/                     # hand_landmarker.task & trained .joblib classifiers
└── scripts/                    # Profiling, landmark extraction, feature engineering & training
```

---

## Installation & Local Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd "Mudra AI"
```

### 2. Backend Setup (Python + FastAPI)
```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```

Start the FastAPI backend:
```bash
.\.venv\Scripts\uvicorn.exe main:app --app-dir backend --host 127.0.0.1 --port 8000
```

### 3. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser. *(Camera access requires `localhost` or `HTTPS`.)*

### 4. Environment Variables
- **Frontend (`frontend/.env`):**
  - `VITE_API_URL` — Base URL of the FastAPI backend (defaults to `http://localhost:8000`).
- **Backend:**
  - `ALLOWED_ORIGINS` — Comma-separated allowed CORS origins (defaults to `http://localhost:5173,http://127.0.0.1:5173`).

---

## Deployment Overview (Planned)

- **Frontend:** Static build (`cd frontend && npm run build` → `dist/`) suitable for **Netlify** (requires `VITE_API_URL` set to the deployed HTTPS backend).
- **Backend:** Python FastAPI service suitable for **Render** (requires `ALLOWED_ORIGINS` set to the deployed HTTPS frontend URL).

---

## Privacy & Responsible Use

- In `backend/main.py` and `backend/services/hand_detector.py`, uploaded webcam frames are decoded in memory (`np.frombuffer` / `cv2.imdecode`) for landmark extraction and are not written to disk by the application. Hosting-provider access logs are outside the application's control.
- **Educational Disclaimer:** Mudra is an AI-assisted learning aid intended to complement—not replace—instruction from qualified Indian classical dance teachers.

---

## Roadmap

- **Current (Level 1):** Bharatanatyam Asamyutha Hasta library, guided practice, and 30-class live webcam recognition.
- **Next:** Real-world evaluation with external Bharatanatyam dancers (`docs/pre_launch_evaluation/real_world_testing_template.csv`), practitioner-verified phonetic pronunciations, and improved handling of self-occluded mudras.
- **Future:** Samyutha Hastas, Mohiniyattam, Kuchipudi, and Odissi modules.

---

## Acknowledgements & Motivation

Created by **Vedha Mahadevan** (*Classical Dancer · Software Development Enthusiast*) to make the traditional vocabulary of Indian classical dance gestures more accessible through thoughtful technology.
