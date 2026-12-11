"""Prepara la segunda descarga del DENUE (servicios personales, CDMX, 0 a 5 personas) para Supabase.

Uso: python -I scripts/04_preparar_servicios.py data/raw/servicios/INEGI_DENUE_10122026.csv supabase/seed/negocios_servicios.json
Salida compacta (lista de listas) para que pese poco:
[denue_id, nombre, categoria, actividad, tipo_establecimiento, direccion, colonia, municipio, mercado, lat, lon]
Quita teléfono, correo, sitio web y razón social.
"""
import collections
import csv
import json
import sys

def limpio(v):
    return " ".join((v or "").split())

def categoria(scian, nombre):
    n = nombre.upper()
    if scian == "812110":
        return "Barbería" if "BARBER" in n else "Estética"
    if scian == "812210":
        return "Lavandería"
    if scian == "812130" and any(p in n for p in ("BOLER", "BOLEO", "BOLEAD", "CALZADO", "ASEO DE")):
        return "Bolería"
    return "Sanitarios y baños"

filas, vistos, cuenta = [], set(), collections.Counter()
for r in csv.DictReader(open(sys.argv[1], encoding="latin-1", newline="")):
    if r["ID"] in vistos:
        continue
    vistos.add(r["ID"])
    nombre = limpio(r["Nombre de la Unidad Económica"])[:120] or "Sin nombre"
    if len(nombre) < 2:
        nombre = (nombre + " Sin nombre").strip()
    cat = categoria(limpio(r["Código de la clase de actividad SCIAN"]), nombre)
    cuenta[cat] += 1
    calle = " ".join(p for p in [limpio(r["Tipo de vialidad"]).title(), limpio(r["Nombre de la vialidad"]).title()] if p)
    num = limpio(r["Número exterior o kilómetro"])
    if num and num not in ("0", "SN"):
        calle += " " + num + limpio(r["Letra exterior"])
    filas.append([int(r["ID"]), nombre, cat, limpio(r["Nombre de clase de la actividad"]), limpio(r["Tipo de establecimiento"]),
                  calle or None, limpio(r["Nombre de asentamiento humano"]).title() or None, limpio(r["Municipio"]),
                  limpio(r["Corredor industrial, centro comercial o mercado público"]).title() or None,
                  round(float(r["Latitud"]), 6), round(float(r["Longitud"]), 6)])
json.dump(filas, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(filas), "negocios ->", sys.argv[2]); print(dict(cuenta))
