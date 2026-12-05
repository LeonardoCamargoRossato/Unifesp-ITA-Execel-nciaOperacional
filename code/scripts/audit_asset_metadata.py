#!/usr/bin/env python3
"""Compute public asset metadata without modifying originals or exposing private assets."""
import hashlib
import json
from pathlib import Path
import xml.etree.ElementTree as ET

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
inventory = json.loads((ROOT / "documentation/AssetInventory.json").read_text(encoding="utf-8"))
report = []
for item in inventory:
    assert item["access"] == "public"
    path = (ROOT / item["path"]).resolve()
    assert path.is_relative_to(ROOT / "code/public/assets")
    data = path.read_bytes()
    row = {"id": item["id"], "path": item["path"], "sizeBytes": len(data),
           "sha256": hashlib.sha256(data).hexdigest(), "dimensions": None}
    if isinstance(item.get("sizeBytes"), int):
        assert item["sizeBytes"] == len(data), item["id"]
    if len(str(item.get("sha256", ""))) == 64:
        assert item["sha256"] == row["sha256"], item["id"]
    if path.suffix.lower() == ".svg":
        svg = ET.fromstring(data)
        row["dimensions"] = {"viewBox": svg.get("viewBox"), "width": svg.get("width"), "height": svg.get("height")}
    elif path.suffix.lower() in (".png", ".webp", ".jpg", ".jpeg"):
        with Image.open(path) as image:
            row["dimensions"] = {"width": image.width, "height": image.height, "unit": "px"}
    elif path.suffix.lower() == ".pdf":
        with fitz.open(stream=data, filetype="pdf") as doc:
            row["dimensions"] = {"pages": len(doc), "firstPageWidth": doc[0].rect.width,
                                 "firstPageHeight": doc[0].rect.height, "unit": "pt"}
    report.append(row)
out = ROOT / "code" / "test-results" / "AssetMetadata.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(report, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
print(f"Asset metadata verified: {len(report)} public assets; metadata artifact generated.")
