# Barrio Estrella

Calificador de pequeños negocios, sobre todo los que suelen estar en la informalidad: puestos callejeros, barberías, estéticas y otros servicios de barrio.
La gente califica **qué tan bueno** es el servicio y **qué tan rápido** atienden, para que otros sepan qué esperar.

**Página en vivo: https://barrio-estrella.vercel.app**

Construido en **Supabase Builder Day** (10 de diciembre de 2026) con Supabase (base de datos, inicio de sesión, fotos y tiempo real) y Vercel.

## Dos tipos de usuario

- **Dueño del negocio**: registra o reclama su puesto y ve sus calificaciones.
- **Calificador**: encuentra negocios en el mapa y califica calidad y rapidez.

## Datos de arranque

Directorio Estadístico Nacional de Unidades Económicas (DENUE, INEGI), descarga del 10-dic-2026:
1,578 negocios de 0 a 5 personas en la Ciudad de México, comercio al por mayor de alimentos y bebidas.
Se quitan teléfono, correo, sitio web y razón social antes de cargarlos.

## Estructura

- `scripts/` limpieza y carga de datos
- `supabase/` esquema de la base de datos
- `web/` página publicada en Vercel
