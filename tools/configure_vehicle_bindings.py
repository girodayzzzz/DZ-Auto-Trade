#!/usr/bin/env python3
"""Create a deploy-only Wrangler config for explicitly configured D1 resources."""
import argparse
import re
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--d1-id", default="")
parser.add_argument("--crm-id", default="")
parser.add_argument("--source", default="wrangler.toml")
parser.add_argument("--output", default="wrangler.generated.toml")
args = parser.parse_args()

database_id = args.d1_id.strip()
crm_id = args.crm_id.strip()
for value, label in [(database_id, "VEHICLES_D1_DATABASE_ID"), (crm_id, "CRM_D1_DATABASE_ID")]:
    if value and not re.fullmatch(r"[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}", value):
        raise SystemExit(f"{label} must be a real Cloudflare D1 UUID.")
if database_id and crm_id and database_id.lower() == crm_id.lower():
    raise SystemExit("CRM and vehicle databases must be separate.")

source = Path(args.source).read_text(encoding="utf-8")
if "[[d1_databases]]" in source or "[[r2_buckets]]" in source:
    raise SystemExit("Vehicle bindings must not be duplicated in the base config.")

generated = source.rstrip() + "\n"
if database_id:
    generated += f'''\n\n[[d1_databases]]
binding = "VEHICLES_DB"
database_name = "dz-auto-trade-vehicles"
database_id = "{database_id}"
migrations_dir = "migrations"

[[r2_buckets]]
binding = "VEHICLE_IMAGES"
bucket_name = "dz-auto-trade-vehicle-images"
'''
if crm_id:
    generated += f'''
[[d1_databases]]
binding = "CRM_DB"
database_name = "dz-auto-trade-crm"
database_id = "{crm_id}"
migrations_dir = "crm-migrations"
'''
Path(args.output).write_text(generated, encoding="utf-8")
