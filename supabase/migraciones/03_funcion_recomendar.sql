-- Chat «Pregúntale a Checo»: recomendaciones con promedio bayesiano (con pocas opiniones se acerca a 3) y cercanía.
create or replace function public.recomendar(
  p_categoria text default null, p_texto text default null,
  p_lat double precision default null, p_lon double precision default null,
  p_orden text default 'calidad', p_limite int default 5)
returns table (id bigint, nombre text, categoria text, colonia text, municipio text, lat double precision, lon double precision,
               num_calificaciones int, calidad_prom numeric, rapidez_prom numeric, puntaje numeric, distancia_m double precision)
language sql stable security invoker set search_path = '' as $$
  select r.id, r.nombre, r.categoria, r.colonia, r.municipio, r.lat, r.lon, r.num_calificaciones, r.calidad_prom, r.rapidez_prom,
         round((coalesce(case when p_orden = 'rapidez' then r.rapidez_prom else r.calidad_prom end, 0) * r.num_calificaciones + 3 * 2)
               / (r.num_calificaciones + 2), 2) as puntaje,
         case when p_lat is not null and p_lon is not null
              then 111320 * sqrt(power(r.lat - p_lat, 2) + power((r.lon - p_lon) * cos(radians(p_lat)), 2)) end as distancia_m
  from public.negocios_resumen r
  where (p_categoria is null or r.categoria = p_categoria)
    and (p_texto is null or r.municipio ilike '%' || p_texto || '%' or r.colonia ilike '%' || p_texto || '%' or r.nombre ilike '%' || p_texto || '%')
    and (p_lat is null or (abs(r.lat - p_lat) < 0.05 and abs(r.lon - p_lon) < 0.05))
  order by puntaje desc, r.num_calificaciones desc, distancia_m asc nulls last, r.nombre
  limit least(greatest(p_limite, 1), 20)
$$;
grant execute on function public.recomendar(text, text, double precision, double precision, text, int) to anon, authenticated;
