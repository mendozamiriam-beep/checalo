-- Barrio Estrella · esquema de la base de datos (Supabase Postgres)
-- Dos roles: 'dueno' (publica su negocio y responde) y 'calificador' (califica, opina, sube fotos).
-- Los calificadores también reciben reputación: tono de sus opiniones, frecuencia y credibilidad.

create schema if not exists private;

-- ───────────── Perfiles ─────────────
create table public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  rol text not null default 'calificador' check (rol in ('dueno', 'calificador')),
  nombre text not null check (char_length(nombre) between 2 and 40),
  creado timestamptz not null default now()
);

create or replace function private.crear_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id, rol, nombre)
  values (
    new.id,
    case when new.raw_user_meta_data->>'rol' = 'dueno' then 'dueno' else 'calificador' end,
    coalesce(nullif(left(trim(new.raw_user_meta_data->>'nombre'), 40), ''), 'Vecino ' || left(new.id::text, 4))
  );
  return new;
end $$;

create trigger al_crear_usuario after insert on auth.users
for each row execute function private.crear_perfil();

create or replace function private.mi_rol() returns text
language sql stable security definer set search_path = '' as $$
  select rol from public.perfiles where id = auth.uid()
$$;

-- ───────────── Negocios ─────────────
create table public.negocios (
  id bigint generated always as identity primary key,
  denue_id bigint unique,
  dueno_id uuid references public.perfiles(id) on delete set null,
  nombre text not null check (char_length(nombre) between 2 and 120),
  categoria text not null,
  actividad text,
  tipo_establecimiento text,
  descripcion text check (char_length(descripcion) <= 1000),
  servicios text[] not null default '{}',
  horario text check (char_length(horario) <= 200),
  direccion text,
  colonia text,
  municipio text,
  mercado text,
  lat double precision not null check (lat between 14 and 33),
  lon double precision not null check (lon between -119 and -86),
  foto_path text,
  fuente text not null default 'registro' check (fuente in ('denue', 'registro')),
  creado timestamptz not null default now()
);
create index negocios_dueno_idx on public.negocios (dueno_id);
create index negocios_categoria_idx on public.negocios (categoria);

-- ───────────── Calificaciones (calidad + rapidez + opinión + foto) ─────────────
create table public.calificaciones (
  id bigint generated always as identity primary key,
  negocio_id bigint not null references public.negocios(id) on delete cascade,
  autor_id uuid not null default auth.uid() references public.perfiles(id) on delete cascade,
  calidad smallint not null check (calidad between 1 and 5),
  rapidez smallint not null check (rapidez between 1 and 5),
  opinion text check (char_length(opinion) <= 1000),
  foto_path text,
  creado timestamptz not null default now(),
  unique (negocio_id, autor_id)
);
create index calificaciones_autor_idx on public.calificaciones (autor_id);

-- ───────────── Derecho de réplica del dueño ─────────────
create table public.replicas (
  calificacion_id bigint primary key references public.calificaciones(id) on delete cascade,
  dueno_id uuid not null default auth.uid() references public.perfiles(id) on delete cascade,
  texto text not null check (char_length(texto) between 1 and 1000),
  creado timestamptz not null default now()
);
create index replicas_dueno_idx on public.replicas (dueno_id);

-- ───────────── Votos de credibilidad sobre cada calificación ─────────────
create table public.votos (
  calificacion_id bigint not null references public.calificaciones(id) on delete cascade,
  votante_id uuid not null default auth.uid() references public.perfiles(id) on delete cascade,
  creible boolean not null,
  creado timestamptz not null default now(),
  primary key (calificacion_id, votante_id)
);
create index votos_votante_idx on public.votos (votante_id);

-- ───────────── Vistas ─────────────
create view public.negocios_resumen with (security_invoker = true) as
select n.*,
       count(c.id)::int as num_calificaciones,
       round(avg(c.calidad), 1) as calidad_prom,
       round(avg(c.rapidez), 1) as rapidez_prom
from public.negocios n
left join public.calificaciones c on c.negocio_id = n.id
group by n.id;

create view public.opiniones with (security_invoker = true) as
select c.id, c.negocio_id, c.autor_id, c.calidad, c.rapidez, c.opinion, c.foto_path, c.creado,
       p.nombre as autor_nombre,
       r.texto as replica, r.creado as replica_fecha,
       (select count(*) from public.votos v where v.calificacion_id = c.id and v.creible)::int as votos_creible,
       (select count(*) from public.votos v where v.calificacion_id = c.id and not v.creible)::int as votos_no_creible
from public.calificaciones c
join public.perfiles p on p.id = c.autor_id
left join public.replicas r on r.calificacion_id = c.id;

-- Reputación del calificador: tono (promedio de calidad+rapidez: ≥4 buena, ≤2 mala, resto neutra),
-- frecuencia y credibilidad según los votos de otros usuarios.
create view public.reputacion with (security_invoker = true) as
select p.id, p.nombre, p.rol, p.creado as miembro_desde,
       coalesce(c.n, 0) as num_calificaciones,
       coalesce(c.buenas, 0) as buenas,
       coalesce(c.neutras, 0) as neutras,
       coalesce(c.malas, 0) as malas,
       coalesce(c.ultimos_30, 0) as ultimos_30_dias,
       c.ultima,
       coalesce(v.creibles, 0) as votos_creible,
       coalesce(v.no_creibles, 0) as votos_no_creible,
       case when coalesce(v.creibles, 0) + coalesce(v.no_creibles, 0) > 0
            then round(100.0 * v.creibles / (v.creibles + v.no_creibles))::int end as credibilidad_pct
from public.perfiles p
left join (
  select autor_id, count(*)::int as n,
         count(*) filter (where calidad + rapidez >= 8)::int as buenas,
         count(*) filter (where calidad + rapidez between 5 and 7)::int as neutras,
         count(*) filter (where calidad + rapidez <= 4)::int as malas,
         count(*) filter (where creado > now() - interval '30 days')::int as ultimos_30,
         max(creado) as ultima
  from public.calificaciones group by autor_id
) c on c.autor_id = p.id
left join (
  select c.autor_id,
         count(*) filter (where v.creible)::int as creibles,
         count(*) filter (where not v.creible)::int as no_creibles
  from public.votos v join public.calificaciones c on c.id = v.calificacion_id
  group by c.autor_id
) v on v.autor_id = p.id;

-- ───────────── Seguridad (RLS) ─────────────
alter table public.perfiles enable row level security;
alter table public.negocios enable row level security;
alter table public.calificaciones enable row level security;
alter table public.replicas enable row level security;
alter table public.votos enable row level security;

revoke all on public.perfiles, public.negocios, public.calificaciones, public.replicas, public.votos from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.perfiles, public.negocios, public.calificaciones, public.replicas, public.votos,
                public.negocios_resumen, public.opiniones, public.reputacion to anon, authenticated;
grant insert, update, delete on public.negocios, public.calificaciones, public.replicas, public.votos to authenticated;
grant update (nombre, rol) on public.perfiles to authenticated;
grant usage on schema private to authenticated;
grant execute on function private.mi_rol() to authenticated;

-- Lectura pública de todo (es un directorio abierto)
create policy "leer perfiles" on public.perfiles for select to anon, authenticated using (true);
create policy "leer negocios" on public.negocios for select to anon, authenticated using (true);
create policy "leer calificaciones" on public.calificaciones for select to anon, authenticated using (true);
create policy "leer replicas" on public.replicas for select to anon, authenticated using (true);
create policy "leer votos" on public.votos for select to anon, authenticated using (true);

create policy "editar mi perfil" on public.perfiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Negocios: solo dueños registran; un dueño puede reclamar un negocio del DENUE sin dueño
create policy "dueno registra negocio" on public.negocios for insert to authenticated
  with check (dueno_id = (select auth.uid()) and fuente = 'registro' and (select private.mi_rol()) = 'dueno');
create policy "dueno edita o reclama" on public.negocios for update to authenticated
  using (dueno_id = (select auth.uid()) or (dueno_id is null and (select private.mi_rol()) = 'dueno'))
  with check (dueno_id = (select auth.uid()));
create policy "dueno borra lo que registro" on public.negocios for delete to authenticated
  using (dueno_id = (select auth.uid()) and fuente = 'registro');

-- Calificaciones: solo calificadores, y nunca sobre su propio negocio
create policy "calificador califica" on public.calificaciones for insert to authenticated
  with check (
    autor_id = (select auth.uid())
    and (select private.mi_rol()) = 'calificador'
    and not exists (select 1 from public.negocios n where n.id = negocio_id and n.dueno_id = (select auth.uid()))
  );
create policy "autor edita su calificacion" on public.calificaciones for update to authenticated
  using (autor_id = (select auth.uid())) with check (autor_id = (select auth.uid()));
create policy "autor borra su calificacion" on public.calificaciones for delete to authenticated
  using (autor_id = (select auth.uid()));

-- Réplica: solo el dueño del negocio calificado
create policy "dueno replica" on public.replicas for insert to authenticated
  with check (
    dueno_id = (select auth.uid())
    and exists (select 1 from public.calificaciones c join public.negocios n on n.id = c.negocio_id
                where c.id = calificacion_id and n.dueno_id = (select auth.uid()))
  );
create policy "dueno edita replica" on public.replicas for update to authenticated
  using (dueno_id = (select auth.uid())) with check (dueno_id = (select auth.uid()));
create policy "dueno borra replica" on public.replicas for delete to authenticated
  using (dueno_id = (select auth.uid()));

-- Votos de credibilidad: cualquiera con cuenta, salvo el autor de la calificación y el dueño del negocio
create policy "votar credibilidad" on public.votos for insert to authenticated
  with check (
    votante_id = (select auth.uid())
    and not exists (select 1 from public.calificaciones c join public.negocios n on n.id = c.negocio_id
                    where c.id = calificacion_id
                      and (c.autor_id = (select auth.uid()) or n.dueno_id is not distinct from (select auth.uid())))
  );
create policy "cambiar mi voto" on public.votos for update to authenticated
  using (votante_id = (select auth.uid())) with check (votante_id = (select auth.uid()));
create policy "quitar mi voto" on public.votos for delete to authenticated
  using (votante_id = (select auth.uid()));

-- ───────────── Fotos (Storage) ─────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "subir mis fotos" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "borrar mis fotos" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ───────────── Tiempo real (el dueño ve llegar calificaciones al momento) ─────────────
alter publication supabase_realtime add table public.calificaciones, public.replicas, public.votos;
