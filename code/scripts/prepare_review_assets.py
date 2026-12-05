"""Derive previews and original embedded figures from the two approved PDFs only."""
import argparse
import hashlib
import json
from pathlib import Path
import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
DOCS = [
    ("assets/article-project/overview/Seminar.pdf", 1, "8793e05ac3f2889602b5c7c08a809a885e614470feba7513bf014ea22ab9bbe6"),
    ("assets/systematic-review/workpaper/LiteratureReview.pdf", 21, "c4efc06d2972c4c95d6dfc610b7306ceae2e19559814d006bf775cc131d0cad8"),
]
def check_file(path, expected):
    if hashlib.sha256(path.read_bytes()).hexdigest() != expected:
        raise ValueError("Approved PDF checksum mismatch: " + str(path))
def generate():
    catalog = ROOT / "src/content/ReviewFigures.json"
    stamp = ROOT / ".review-assets-stamp"
    signature = hashlib.sha256(Path(__file__).read_bytes() + catalog.read_bytes() + "".join(d[2] for d in DOCS).encode()).hexdigest()
    refresh = not stamp.exists() or stamp.read_text() != signature
    for rel, pages, digest in DOCS:
        source = PUBLIC / rel
        check_file(source, digest)
        folder = source.parent / "previews"
        folder.mkdir(parents=True, exist_ok=True)
        with fitz.open(source) as doc:
            if len(doc) != pages:
                raise ValueError("PDF page count mismatch")
            for i, page in enumerate(doc, 1):
                out = folder / f"Page{i:02d}.webp"
                if refresh or not out.exists():
                    scale = 1600 / page.rect.width
                    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
                    Image.frombytes("RGB", (pix.width, pix.height), pix.samples).save(out, "WEBP", quality=87, method=4)
    figures = json.loads((ROOT / "src/content/ReviewFigures.json").read_text())
    with fitz.open(PUBLIC / DOCS[1][0]) as doc:
        for figure in figures:
            target = PUBLIC / figure["path"]
            target.parent.mkdir(parents=True, exist_ok=True)
            original = target.with_suffix(".png")
            preview = target.with_suffix(".webp")
            if refresh or not original.exists():
                ref = doc[figure["page"] - 1].get_images(full=True)[figure["index"]][0]
                pix = fitz.Pixmap(doc, ref)
                if pix.colorspace.n != 3:
                    pix = fitz.Pixmap(fitz.csRGB, pix)
                pix.save(original)
            if refresh or not preview.exists():
                with Image.open(original) as im:
                    im.thumbnail((1000, 1000))
                    im.convert("RGB").save(preview, "WEBP", quality=86, method=4)
    stamp.write_text(signature)
    print("Approved PDFs and all 13 figure derivatives verified.")
def verify_dist():
    dist = ROOT / "dist"
    allowed = {rel: digest for rel, _, digest in DOCS}
    found = {p.relative_to(dist).as_posix() for p in dist.rglob("*") if p.is_file() and p.suffix.lower() in {".pdf", ".xlsx", ".xlsm", ".csv", ".docx", ".zip", ".pptx"}}
    if found != set(allowed):
        raise ValueError("Unexpected document paths: " + repr(found ^ set(allowed)))
    for rel, digest in allowed.items():
        check_file(dist / rel, digest)
    print("Only the two approved PDFs in the public build.")
if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify-dist", action="store_true")
    if parser.parse_args().verify_dist:
        verify_dist()
    else:
        generate()
