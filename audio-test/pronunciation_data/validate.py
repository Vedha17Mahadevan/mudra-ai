"""Validation script for audio-test/pronunciation_data/mudras.json."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DATA_PATH = Path(__file__).resolve().parent / "mudras.json"
FRONTEND_MUDRAS_PATH = ROOT / "frontend" / "src" / "data" / "mudras.json"

REQUIRED_FIELDS = {
    "id",
    "englishName",
    "hindiText",
    "hindiPronunciation",
    "audioFilename",
    "status",
    "notes",
}

ALLOWED_SHARED_FILENAMES = {"katakamukha.wav"}


def main() -> None:
    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    frontend_mudras = json.loads(FRONTEND_MUDRAS_PATH.read_text(encoding="utf-8"))
    expected_ids = [item["datasetLabel"] for item in frontend_mudras]

    assert len(records) == 30, f"Expected 30 records, found {len(records)}"

    record_ids = [r["id"] for r in records]
    assert len(set(record_ids)) == 30, "Duplicate record IDs found"
    assert set(record_ids) == set(expected_ids), (
        f"ID mismatch: missing={set(expected_ids) - set(record_ids)}, "
        f"extra={set(record_ids) - set(expected_ids)}"
    )

    seen_filenames: dict[str, str] = {}
    for r in records:
        missing_fields = REQUIRED_FIELDS - set(r.keys())
        assert not missing_fields, f"Record {r.get('id')} missing fields: {missing_fields}"
        assert r["status"] == "pending", f"Record {r['id']} status is {r['status']!r}, expected 'pending'"
        fname = r["audioFilename"]
        assert fname == fname.lower() and fname.endswith(".wav"), f"Invalid filename: {fname}"
        if fname in seen_filenames and fname not in ALLOWED_SHARED_FILENAMES:
            raise AssertionError(f"Unexpected duplicate audioFilename {fname} for {r['id']} and {seen_filenames[fname]}")
        seen_filenames[fname] = r["id"]

    print("ALL CHECKS PASSED: 30 records verified, all fields present, all statuses 'pending'.")


if __name__ == "__main__":
    main()
