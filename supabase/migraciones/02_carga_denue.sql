-- Carga de los negocios del DENUE (INEGI) desde los JSON públicos del repo, sin llaves:
-- Postgres los descarga con la extensión http y después se quita la extensión.
create extension if not exists http with schema extensions;
select extensions.http_set_curlopt('CURLOPT_TIMEOUT', '90');

-- 1) 1,578 negocios de alimentos (lista de objetos)
insert into public.negocios (denue_id, nombre, categoria, actividad, tipo_establecimiento, direccion, colonia, municipio, mercado, lat, lon, fuente)
select x.denue_id, x.nombre, x.categoria, x.actividad, x.tipo_establecimiento, x.direccion, x.colonia, x.municipio, x.mercado, x.lat, x.lon, 'denue'
from jsonb_to_recordset((select r.content::jsonb from extensions.http_get(
  'https://raw.githubusercontent.com/mendozamiriam-beep/checalo/main/supabase/seed/negocios_denue.json') r where r.status = 200))
  as x(denue_id bigint, nombre text, categoria text, actividad text, tipo_establecimiento text, direccion text,
       colonia text, municipio text, mercado text, lat double precision, lon double precision)
on conflict (denue_id) do nothing;

-- 2) 29,692 servicios (lista de listas compacta)
insert into public.negocios (denue_id, nombre, categoria, actividad, tipo_establecimiento, direccion, colonia, municipio, mercado, lat, lon, fuente)
select (e->>0)::bigint, e->>1, e->>2, e->>3, e->>4, e->>5, e->>6, e->>7, e->>8, (e->>9)::float8, (e->>10)::float8, 'denue'
from jsonb_array_elements((select r.content::jsonb from extensions.http_get(
  'https://raw.githubusercontent.com/mendozamiriam-beep/checalo/main/supabase/seed/negocios_servicios.json') r where r.status = 200)) e
on conflict (denue_id) do nothing;

drop extension if exists http;
