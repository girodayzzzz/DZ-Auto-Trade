#!/usr/bin/env python3
"""Report public catalog supplier metadata without emitting private values."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIELDS = ("supplierPrice", "purchaseUrl", "purchasePrice", "costPrice", "supplierCost")


def counts(products):
    return {key: sum(bool(str(row.get(key) or "").strip()) for row in products) for key in FIELDS}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--strict", action="store_true", help="exit nonzero if any private-field values are present")
    args = parser.parse_args()
    products = json.loads((ROOT / "products.json").read_text())["products"]
    found = counts(products)
    for field, count in found.items():
        print(f"{field}: {count} populated public catalog records")
    if any(found.values()):
        print("WARNING: preserve an approved private backup and remove private purchasing metadata from public artifacts only after owner review.")
    return int(args.strict and any(found.values()))


if __name__ == "__main__":
    raise SystemExit(main())
