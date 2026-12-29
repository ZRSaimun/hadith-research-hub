#!/usr/bin/env python3
"""Small deployment-time validator for Hadith Research Hub."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
required = [
    "index.html", "library.html", "reading.html", "routine.html",
    "dawah.html", "witr.html", "adhkar.html", "styles.css", "ui.js"
]
errors = []
for name in required:
    path = ROOT / name
    if not path.exists():
        errors.append(f"missing required file: {name}")

if not errors:
    home = (ROOT / "index.html").read_text(encoding="utf-8")
    adhkar = (ROOT / "adhkar.html").read_text(encoding="utf-8")
    checks = [
        ("home prayer navigation", all(f"folder={p}" in home for p in ("fajr","dhuhr","asr","maghrib","isha"))),
        ("adhkar has Arabic text", bool(re.search(r"[\u0600-\u06ff]", adhkar))),
        ("adhkar has source links", "sunnah.com" in adhkar),
        ("shared stylesheet linked", all('href="styles.css"' in (ROOT / n).read_text(encoding="utf-8") for n in required if n.endswith(".html"))),
    ]
    for label, passed in checks:
        if not passed:
            errors.append(f"failed check: {label}")

if errors:
    print("Hadith Research Hub validation failed:")
    print("\n".join(f"- {e}" for e in errors))
    sys.exit(1)

print(f"Hadith Research Hub validation passed ({len(required)} required assets checked).")
