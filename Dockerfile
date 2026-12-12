FROM python:3.12.10-slim

WORKDIR /app

# Install Linux runtime libraries required by MediaPipe HandLandmarker and OpenCV
RUN apt-get update && apt-get install -y --no-install-recommends \
    libegl1 \
    libgles2 \
    libglib2.0-0 \
    libgl1 \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies first for better layer caching
COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt

# Preserve repository-root layout so backend/, models/, and scripts/ resolve as expected
COPY backend ./backend
COPY models ./models
COPY scripts ./scripts

EXPOSE 10000

CMD ["sh", "-c", "uvicorn main:app --app-dir backend --host 0.0.0.0 --port ${PORT:-10000}"]
