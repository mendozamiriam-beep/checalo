"""Carga negocios_para_importar.csv en Supabase usando la llave SECRETA guardada en .env (nunca en git).

.env debe tener SUPABASE_URL y SUPABASE_SECRET_KEY (Panel → Project Settings → API Keys → Secret keys).
Uso: python -I scripts/03_cargar_negocios.py data/processed/negocios_para_importar.csv
Es idempotente: si un denue_id ya existe, lo actualiza.
"""
import csv
import json
import pathlib
import sys
import urllib.request

env = {}
for linea in pathlib.Path(__file__).resolve().parent.parent.joinpath(".env").read_text(encoding="utf-8").splitlines():
    if "=" in linea and not linea.strip().startswith("#"):
        k, v = linea.split("=", 1)
        env[k.strip()] = v.strip()
url, llave = env["SUPABASE_URL"].rstrip("/"), env["SUPABASE_SECRET_KEY"]

filas = []
for r in csv.DictReader(open(sys.argv[1], encoding="utf-8", newline="")):
    r = {k: (v if v != "" else None) for k, v in r.items()}
    r["denue_id"] = int(r["denue_id"]); r["lat"] = float(r["lat"]); r["lon"] = float(r["lon"])
    filas.append(r)

for i in range(0, len(filas), 500):
    lote = filas[i:i + 500]
    req = urllib.request.Request(
        f"{url}/rest/v1/negocios?on_conflict=denue_id", data=json.dumps(lote).encode("utf-8"), method="POST",
        headers={"apikey": llave, "Authorization": f"Bearer {llave}", "Content-Type": "application/json",
                 "Prefer": "resolution=merge-duplicates,return=minimal"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        print(f"lote {i // 500 + 1}: {len(lote)} filas → HTTP {resp.status}")
print(f"Listo: {len(filas)} negocios enviados")
