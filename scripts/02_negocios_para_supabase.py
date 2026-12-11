"""Convierte negocios_denue.csv al formato exacto de la tabla public.negocios.

Uso: python -I scripts/02_negocios_para_supabase.py data/processed/negocios_denue.csv data/processed/negocios_para_importar.csv
El archivo de salida se puede importar desde el panel de Supabase (Table Editor → negocios → Import data from CSV)
o cargar con scripts/03_cargar_negocios.py.
"""
import csv
import sys

CATEGORIA = {
    "431130": "Frutas y verduras",
    "431110": "Abarrotes", "431150": "Abarrotes", "431193": "Abarrotes", "431199": "Abarrotes", "431220": "Abarrotes",
    "431121": "Carnes y pescados", "431122": "Carnes y pescados", "431123": "Carnes y pescados", "431170": "Carnes y pescados",
    "431140": "Lácteos y huevo", "431160": "Lácteos y huevo",
    "431180": "Dulces y botanas", "431191": "Dulces y botanas", "431192": "Dulces y botanas", "431194": "Dulces y botanas",
    "431211": "Bebidas", "431212": "Bebidas", "431213": "Bebidas",
}
campos = ["denue_id", "nombre", "categoria", "actividad", "tipo_establecimiento", "direccion", "colonia",
          "municipio", "mercado", "lat", "lon", "fuente"]
n = 0
with open(sys.argv[1], encoding="utf-8", newline="") as f, open(sys.argv[2], "w", encoding="utf-8", newline="") as g:
    w = csv.DictWriter(g, fieldnames=campos)
    w.writeheader()
    for r in csv.DictReader(f):
        w.writerow({
            "denue_id": r["denue_id"], "nombre": r["nombre"][:120],
            "categoria": CATEGORIA.get(r["scian"], "Otro"),
            "actividad": r["actividad"], "tipo_establecimiento": r["tipo_establecimiento"],
            "direccion": r["direccion"] or None, "colonia": r["colonia"] or None, "municipio": r["municipio"],
            "mercado": r["mercado"] or None, "lat": r["lat"], "lon": r["lon"], "fuente": "denue",
        })
        n += 1
print(f"{n} negocios listos en {sys.argv[2]}")
