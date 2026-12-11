"""Limpia la descarga del DENUE (INEGI) y deja un CSV en UTF-8 listo para Supabase.

Uso: python -I scripts/01_preparar_denue.py data/raw/INEGI_DENUE_10122026.csv data/processed/negocios_denue.csv
Quita teléfono, correo, sitio web y razón social.
"""
import csv
import sys

entrada, salida = sys.argv[1], sys.argv[2]

def limpio(v):
    return " ".join((v or "").split())

def direccion(r):
    partes = [limpio(r["Tipo de vialidad"]).title(), limpio(r["Nombre de la vialidad"]).title()]
    num = limpio(r["Número exterior o kilómetro"])
    if num and num not in ("0", "SN"):
        partes.append(num + limpio(r["Letra exterior"]))
    return " ".join(p for p in partes if p)

with open(entrada, encoding="latin-1", newline="") as f:
    filas = list(csv.DictReader(f))

campos = ["denue_id", "clee", "nombre", "scian", "actividad", "personal", "tipo_establecimiento",
          "direccion", "colonia", "codigo_postal", "municipio", "mercado", "lat", "lon", "fecha_alta"]
vistos = set()
with open(salida, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=campos)
    w.writeheader()
    for r in filas:
        if r["ID"] in vistos:
            continue
        vistos.add(r["ID"])
        w.writerow({
            "denue_id": int(r["ID"]),
            "clee": limpio(r["Clee"]),
            "nombre": limpio(r["Nombre de la Unidad Económica"]),
            "scian": limpio(r["Código de la clase de actividad SCIAN"]),
            "actividad": limpio(r["Nombre de clase de la actividad"]),
            "personal": limpio(r["Descripcion estrato personal ocupado"]),
            "tipo_establecimiento": limpio(r["Tipo de establecimiento"]),
            "direccion": direccion(r),
            "colonia": limpio(r["Nombre de asentamiento humano"]).title(),
            "codigo_postal": limpio(r["Código Postal"]),
            "municipio": limpio(r["Municipio"]),
            "mercado": limpio(r["Corredor industrial, centro comercial o mercado público"]).title(),
            "lat": float(r["Latitud"]),
            "lon": float(r["Longitud"]),
            "fecha_alta": limpio(r["Fecha de incorporación al DENUE"]),
        })
print(f"{len(filas)} filas leídas, {len(vistos)} negocios escritos en {salida}")
