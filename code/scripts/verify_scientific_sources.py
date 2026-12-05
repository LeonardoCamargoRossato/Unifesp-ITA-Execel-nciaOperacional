#!/usr/bin/env python3
"""Reconcile authorized local source workbooks against public aggregates; never copy or output rows."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from zipfile import ZipFile

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
ROOT = Path(__file__).resolve().parents[1] / "src" / "content"

def sheet(path, number):
    with ZipFile(path) as z:
        shared = []
        if "xl/sharedStrings.xml" in z.namelist():
            shared = ["".join(t.text or "" for t in si.findall(".//m:t", NS))
                      for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS)]
        def value(cell):
            v = cell.find("m:v", NS)
            kind = cell.get("t")
            if kind == "s" and v is not None:
                return shared[int(v.text)]
            if kind == "inlineStr":
                return "".join(t.text or "" for t in cell.findall(".//m:t", NS))
            return v.text if v is not None else ""
        return [{"_row": int(row.get("r")), **{re.match(r"[A-Z]+", c.get("r")).group(): value(c)
                 for c in row.findall("m:c", NS)}}
                for row in ET.fromstring(z.read(f"xl/worksheets/sheet{number}.xml")).findall(".//m:sheetData/m:row", NS)]

def records(rows, col="A"):
    return [r for r in rows if (r.get(col) or "").startswith("SCP-")]

def year(r, col):
    original = int(float(r[col]))
    return 2026 if original == 2027 else original

def years(rows, col):
    return Counter(year(r, col) for r in rows)

def public_years(rows):
    return Counter({int(r["en"]): r["value"] for r in rows if r["value"]})

def load(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))

def main():
    p = argparse.ArgumentParser()
    for key in ("base", "screening", "priority"):
        p.add_argument("--"+key, type=Path, required=True)
    args = p.parse_args()
    d, g, split = load("ReviewData.json"), load("ReviewGeography.json"), load("ReviewIndependentCharts.json")
    raw = [r for i in range(3, 9) for r in records(sheet(args.base, i))]
    unique = records(sheet(args.base, 2))
    candidates = records(sheet(args.screening, 3))
    direct = records(sheet(args.screening, 2))
    priority = records(sheet(args.priority, 1), "B")
    excluded = records(sheet(args.priority, 4))
    assert [len(x) for x in (raw, unique, candidates, direct, priority, excluded)] == [506,491,217,48,14,34]
    assert Counter(r["H"] for r in candidates) == {"A":48,"B":88,"C":61,"D":20}
    assert {r["A"] for r in direct} == {r["A"] for r in candidates if r["H"]=="A"}
    assert {r["B"] for r in priority}.isdisjoint({r["A"] for r in excluded})
    assert {r["B"] for r in priority} | {r["A"] for r in excluded} == {r["A"] for r in direct}
    for records_, col, chart in [(raw,"B",d["rawYears"]),(unique,"B",d["uniqueYears"]),(candidates,"B",g["candidateYears"]),(direct,"B",d["years04"]),(priority,"C",d["years05"])]:
        assert years(records_,col) == public_years(chart)
    assert Counter(r["E"] for r in priority) == Counter({r["pt"]:r["value"] for r in d["management"]})
    assert sorted(Counter(r["D"] for r in excluded).values()) == sorted(r["value"] for r in d["reasons"])
    for key, i, first, last in [("author03",5,6,23),("index03",5,45,62),("author04",7,49,63),("index04",7,66,80)]:
        # Preserve physical row indexes by explicit row attribute; source sheets contain all row entries.
        rs=sheet(args.screening,i)
        expected={r["en"]:r["value"] for r in split[key]}
        source={r.get("A"):int(float(r["B"])) for r in rs if first <= r["_row"] <= last and r.get("A") in expected and re.fullmatch(r"\d+(?:\.0)?",r.get("B",""))}
        assert source==expected, key
    for path in (args.base,args.screening,args.priority):
        print("Source SHA-256:",hashlib.sha256(path.read_bytes()).hexdigest())
    print("PASS: 506/491/217/48/14; classes, normalized years, management, keywords, disjoint T05 partition.")

if __name__=="__main__":
    main()
