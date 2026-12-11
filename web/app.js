/* Chécalo · calificador de puestos callejeros, barberías, estéticas y pequeños negocios */
const cfg = window.CHECALO_CONFIG;
const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);

const A = "#FFC300"; // acento 10 %
const ICO = {
  taco: `<path d="M3 17a9 9 0 0 1 18 0z" fill="currentColor"/><path d="M6.5 14.5c1.5-2 3.2-3 5.5-3s4 1 5.5 3" stroke="${A}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  tijeras: `<circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="18" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M8 16 19 3M16 16 5 3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="10.5" r="1.8" fill="${A}"/>`,
  esmalte: `<rect x="9" y="2" width="6" height="7" rx="1.2" fill="currentColor"/><rect x="5.5" y="9" width="13" height="13" rx="3.5" fill="${A}"/><rect x="5.5" y="9" width="13" height="4" rx="2" fill="currentColor"/>`,
  manzana: `<path d="M12 7.5c-2.2-2-7-1.2-7 4.6S8.6 22 12 20.2c3.4 1.8 7-2.4 7-8.1S14.2 5.5 12 7.5z" fill="currentColor"/><path d="M12 7c0-2 .8-3.8 2.6-4.8" stroke="${A}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13.2 5.2c1.8-1.3 4.3-.8 4.3-.8s-.9 2.4-4.3 1.6z" fill="${A}"/>`,
  canasta: `<path d="M3 9.5h18l-2.2 11H5.2z" fill="currentColor"/><path d="M7 9.5l3-6.5M17 9.5l-3-6.5" stroke="${A}" stroke-width="2.2" stroke-linecap="round"/><path d="M9 13v4.5M12 13v4.5M15 13v4.5" stroke="${A}" stroke-width="1.8" stroke-linecap="round"/>`,
  pez: `<path d="M2 12c3-5 9-6.5 14-2l4.5-3.2v10.4L16 14c-5 4.5-11 3-14-2z" fill="currentColor"/><circle cx="7" cy="11" r="1.6" fill="${A}"/>`,
  huevo: `<path d="M12 2C8 2 5 9 5 14a7 7 0 0 0 14 0c0-5-3-12-7-12z" fill="currentColor"/><circle cx="12" cy="14.5" r="3.2" fill="${A}"/>`,
  dulce: `<circle cx="12" cy="12" r="5.2" fill="currentColor"/><path d="M6.8 12 2 7.8v8.4zM17.2 12 22 7.8v8.4z" fill="${A}"/><path d="M10 9.5c1.5 1 2.5 3 2 5" stroke="${A}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  vaso: `<path d="M5.5 7h13L17 22H7z" fill="currentColor"/><path d="M12.5 7 15 2h3" stroke="${A}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M6.6 11.5h10.8" stroke="${A}" stroke-width="2.2"/>`,
  lavadora: `<rect x="4" y="2" width="16" height="20" rx="3.5" fill="currentColor"/><circle cx="12" cy="13.5" r="5.2" fill="${A}"/><path d="M8.5 14.5c1.2 1 2.4 1 3.5 0s2.3-1 3.5 0" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="8" cy="5.5" r="1.2" fill="${A}"/>`,
  zapato: `<path d="M2 17.5v-5.5l5-1 3-4.5 3.2 4.4 6.3 2.1a3 3 0 0 1 2.5 3v1.5z" fill="currentColor"/><path d="M2 20h20" stroke="${A}" stroke-width="2.6" stroke-linecap="round"/>`,
  gota: `<path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" fill="currentColor"/><path d="M8.8 15a3.2 3.2 0 0 0 3.2 3.2" stroke="${A}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  llave: `<path d="M14.5 2.5a5.5 5.5 0 0 0-5 7.6L3 16.6V21h4.4l6.5-6.5a5.5 5.5 0 0 0 7.6-5l-3.2 3.1-3-1-1-3 3.1-3.2a5.5 5.5 0 0 0-2.9-2.9z" fill="currentColor"/><circle cx="6" cy="18" r="1.3" fill="${A}"/>`,
  estrella: `<path d="M12 2.2l3 6.3 6.9.9-5.1 4.8 1.3 6.9L12 17.7l-6.1 3.4 1.3-6.9-5.1-4.8 6.9-.9z" fill="${A}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,
  pin: `<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="12" cy="9" r="2.8" fill="${A}"/>`,
  camara: `<path d="M8 6.5 9.8 3.5h4.4L16 6.5z" fill="currentColor"/><rect x="2" y="6" width="20" height="15" rx="3.5" fill="currentColor"/><circle cx="12" cy="13.5" r="4.3" fill="${A}"/>`,
  chat: `<path d="M3 4h18v12.5H9.5L4.5 20.5v-4H3z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.5 9h9M7.5 12.5h6" stroke="${A}" stroke-width="2.2" stroke-linecap="round"/>`,
  pulgar: `<path d="M2 10h4.2v11H2z" fill="${A}"/><path d="M7.3 10 11 2.2c2.1 0 3.4 1.6 2.9 3.6L13.2 9h6a2.2 2.2 0 0 1 2.2 2.6L20 19.2A2.2 2.2 0 0 1 17.8 21H7.3z" fill="currentColor"/>`,
  medalla: `<path d="M6.5 2h4.3l2.2 6.3H8.7zM13 2h4.5l-2.2 6.3h-4.3z" fill="currentColor"/><circle cx="12" cy="15" r="6.2" fill="${A}"/><path d="M12 11.7l1.1 2.2 2.4.3-1.7 1.6.4 2.4-2.2-1.2-2.2 1.2.4-2.4-1.7-1.6 2.4-.3z" fill="currentColor"/>`,
  tienda: `<path d="M3 3h18l1.2 6.2H1.8z" fill="currentColor"/><path d="M4 9.5h16V21H4z" fill="${A}"/><path d="M10 14h4v7h-4z" fill="currentColor"/>`,
  campana: `<path d="M12 2a6 6 0 0 0-6 6v5.2L4 17.5h16l-2-4.3V8a6 6 0 0 0-6-6z" fill="currentColor"/><circle cx="12" cy="20" r="2.4" fill="${A}"/>`,
  dado: `<rect x="3" y="3" width="18" height="18" rx="4.5" fill="currentColor"/><circle cx="8" cy="8" r="1.8" fill="${A}"/><circle cx="12" cy="12" r="1.8" fill="${A}"/><circle cx="16" cy="16" r="1.8" fill="${A}"/>`,
  trofeo: `<path d="M7 3h10v5.5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H3.5a3.8 3.8 0 0 0 3.8 4.2M17 5h3.5a3.8 3.8 0 0 1-3.8 4.2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M10 14h4v3.5h-4zM7 19h10v2.5H7z" fill="${A}"/>`,
  lupa: `<circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="10" cy="10" r="2.6" fill="${A}"/>`,
  lapiz: `<path d="M3 21l1.2-5L16 4.2a2.4 2.4 0 0 1 3.4 0l.4.4a2.4 2.4 0 0 1 0 3.4L8 19.8z" fill="currentColor"/><path d="M3 21l1.2-5 3.8 3.8z" fill="${A}"/>`,
  flecha: `<path d="M3 11.5 21 3l-8.5 18-2-7.5z" fill="currentColor"/><path d="M10.5 13.5 21 3" stroke="${A}" stroke-width="2"/>`,
};
const ico = (n, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ICO.estrella}</svg>`;
const ROSA = "#E4007C";
const CATS = {
  "Comida callejera": { e: "taco", c: ROSA },
  "Barbería": { e: "tijeras", c: ROSA },
  "Estética": { e: "esmalte", c: ROSA },
  "Frutas y verduras": { e: "manzana", c: ROSA },
  "Abarrotes": { e: "canasta", c: ROSA },
  "Carnes y pescados": { e: "pez", c: ROSA },
  "Lácteos y huevo": { e: "huevo", c: ROSA },
  "Dulces y botanas": { e: "dulce", c: ROSA },
  "Bebidas": { e: "vaso", c: ROSA },
  "Lavandería": { e: "lavadora", c: ROSA },
  "Bolería": { e: "zapato", c: ROSA },
  "Sanitarios y baños": { e: "gota", c: ROSA },
  "Reparaciones": { e: "llave", c: ROSA },
  "Otro servicio": { e: "estrella", c: ROSA },
};
const cat = (k) => CATS[k] || CATS["Otro servicio"];

const estado = {
  negocios: [], porId: new Map(), filtro: "", categoria: null,
  sesion: null, perfil: null, abierto: null, eligiendoUbicacion: null, vecinos: 0, contadoresListos: false,
};

/* ───────── utilidades ───────── */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const estrellas = (n) => "★".repeat(Math.round(n || 0)) + "☆".repeat(5 - Math.round(n || 0));
const fotoUrl = (p) => (p ? (/^https?:\/\//.test(p) ? p : sb.storage.from("fotos").getPublicUrl(p).data.publicUrl) : null);
const fecha = (f) => new Date(f).toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" });
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("ver");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("ver"), 3500);
}
function abrirDialogo(html) { $("#dlg-cuerpo").innerHTML = html; $("#dlg").showModal(); }
function cerrarDialogo() { $("#dlg").close(); }
const MINUS = new Set(["de", "del", "la", "las", "el", "los", "y", "e", "en", "a", "con", "para", "por"]);
function bonito(s) {
  s = String(s ?? "");
  const letras = s.replace(/[^A-Za-zÁÉÍÓÚÑÜáéíóúñü]/g, "");
  if (!letras || letras !== letras.toUpperCase()) return s;
  return s.toLowerCase().split(" ").map((w, i) => (i > 0 && MINUS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
}
const yo = () => estado.sesion?.user?.id || null;

/* ───────── mapa ───────── */
const mapa = L.map("mapa", { zoomControl: true }).setView([19.39, -99.12], 11);
// Mapas de fondo sin llave, en orden de preferencia; si uno no carga, se pasa solo al siguiente.
const MAPAS = [
  {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    etiquetas: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
    opts: { maxNativeZoom: 16, maxZoom: 19, attribution: "Mapa: Esri, HERE, Garmin, © OpenStreetMap · Negocios: DENUE, INEGI" },
  },
  { url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png", opts: { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · Negocios: DENUE, INEGI' } },
  { url: "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", opts: { maxZoom: 19, subdomains: "abc", attribution: "© OpenStreetMap, HOT · Negocios: DENUE, INEGI" } },
];
let capaFondo = null, capaEtiquetas = null, mapaActual = -1;
function ponerMapa(i) {
  if (i >= MAPAS.length) return;
  if (capaFondo) mapa.removeLayer(capaFondo);
  if (capaEtiquetas) { mapa.removeLayer(capaEtiquetas); capaEtiquetas = null; }
  mapaActual = i;
  const m = MAPAS[i];
  let cargados = 0, fallidos = 0;
  capaFondo = L.tileLayer(m.url, m.opts)
    .on("tileload", () => cargados++)
    .on("tileerror", () => { fallidos++; if (!cargados && fallidos >= 4 && mapaActual === i) ponerMapa(i + 1); })
    .addTo(mapa);
  if (m.etiquetas) capaEtiquetas = L.tileLayer(m.etiquetas, { ...m.opts, attribution: "", pane: "overlayPane" }).addTo(mapa);
  setTimeout(() => { if (!cargados && mapaActual === i) ponerMapa(i + 1); }, 8000);
}
ponerMapa(0);
const capa = L.markerClusterGroup({
  showCoverageOnHover: false, maxClusterRadius: 55, chunkedLoading: true, spiderfyOnMaxZoom: true, disableClusteringAtZoom: 19,
  iconCreateFunction: (c) => {
    const n = c.getChildCount(), t = n < 10 ? 36 : n < 100 ? 44 : n < 500 ? 54 : 64;
    return L.divIcon({ className: "", html: `<div class="burbuja" style="width:${t}px;height:${t}px">${n}</div>`, iconSize: [t, t] });
  },
}).addTo(mapa);
const marcadores = new Map();
let pinTemporal = null;

function icono(n) {
  const k = cat(n.categoria);
  const mio = yo() && n.dueno_id === yo() ? " mio" : "";
  return L.divIcon({ className: "", html: `<div class="pin${mio}" style="--c:${k.c};--d:${(Math.random() * 0.7).toFixed(2)}s"><span>${ico(k.e)}</span></div>`, iconSize: [30, 30], iconAnchor: [15, 30] });
}

function visibles() {
  const q = estado.filtro.trim().toLowerCase();
  return estado.negocios.filter((n) => {
    if (estado.categoria && n.categoria !== estado.categoria) return false;
    if (!q) return true;
    return [n.nombre, n.colonia, n.municipio, n.categoria, n.actividad, n.mercado, (n.servicios || []).join(" ")]
      .some((v) => (v || "").toLowerCase().includes(q));
  });
}

function pintarMapa() {
  capa.clearLayers(); marcadores.clear();
  // Varios negocios comparten coordenada (p. ej. la Central de Abasto): se separan un poco en espiral.
  const repetidos = new Map(), nuevos = [];
  for (const n of visibles()) {
    const clave = `${n.lat.toFixed(5)},${n.lon.toFixed(5)}`;
    const i = repetidos.get(clave) || 0; repetidos.set(clave, i + 1);
    const ang = i * 2.4, r = 0.00006 * Math.sqrt(i);
    const m = L.marker([n.lat + r * Math.sin(ang), n.lon + r * Math.cos(ang)], { icon: icono(n), title: n.nombre })
      .on("click", () => abrirFicha(n.id));
    nuevos.push(m); marcadores.set(n.id, m);
  }
  capa.addLayers(nuevos);
}

mapa.on("click", (e) => {
  if (!estado.eligiendoUbicacion) return;
  const { lat, lng } = e.latlng;
  if (pinTemporal) pinTemporal.remove();
  pinTemporal = L.marker([lat, lng]).addTo(mapa);
  const cb = estado.eligiendoUbicacion; estado.eligiendoUbicacion = null;
  cb(lat, lng);
});

/* ───────── chips ───────── */
function pintarChips() {
  const cuenta = {};
  for (const n of estado.negocios) cuenta[n.categoria] = (cuenta[n.categoria] || 0) + 1;
  const cats = Object.keys(CATS).filter((k) => cuenta[k]);
  $("#chips").innerHTML =
    `<button class="chip ${estado.categoria ? "" : "activo"}" data-cat="">Todo <span class="n">${estado.negocios.length}</span></button>` +
    cats.map((k) => `<button class="chip ${estado.categoria === k ? "activo" : ""}" style="--c:${cat(k).c}" data-cat="${esc(k)}">${ico(cat(k).e)} ${esc(k)} <span class="n">${cuenta[k]}</span></button>`).join("");
}
$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  estado.categoria = b.dataset.cat || null; pintarChips(); pintarMapa(); if (!estado.abierto) pintarInicio();
});
$("#buscar").addEventListener("input", (e) => {
  estado.filtro = e.target.value; estado.pestana = "explorar"; estado.mostrar = 30;
  clearTimeout(estado.tBuscar); estado.tBuscar = setTimeout(() => { pintarMapa(); estado.abierto = null; pintarInicio(); }, 300);
});

/* ───────── datos ───────── */
const COLS = "id,nombre,categoria,colonia,municipio,mercado,servicios,tipo_establecimiento,lat,lon,dueno_id,num_calificaciones,calidad_prom,rapidez_prom";
async function cargarNegocios() {
  const { count, error: e0 } = await sb.from("negocios").select("id", { count: "exact", head: true });
  if (e0) { toast("No pude leer los negocios: " + e0.message); return; }
  const paginas = Math.ceil((count || 0) / 1000);
  const res = await Promise.all(Array.from({ length: paginas }, (_, i) =>
    sb.from("negocios_resumen").select(COLS).order("id").range(i * 1000, i * 1000 + 999)));
  const todos = [];
  for (const r of res) { if (r.error) toast("Algunos negocios no cargaron: " + r.error.message); else todos.push(...r.data); }
  estado.negocios = todos; estado.porId = new Map(todos.map((n) => [n.id, n]));
  pintarChips(); pintarMapa();
}
async function refrescarNegocio(id) {
  const { data } = await sb.from("negocios_resumen").select("*").eq("id", id).maybeSingle();
  if (!data) return;
  const i = estado.negocios.findIndex((n) => n.id === id);
  if (i >= 0) estado.negocios[i] = data; else estado.negocios.push(data);
  estado.porId.set(id, data);
}

/* ───────── cuenta ───────── */
async function cargarPerfil() {
  estado.perfil = null;
  if (yo()) {
    const { data } = await sb.from("perfiles").select("*").eq("id", yo()).maybeSingle();
    estado.perfil = data;
  }
  pintarCuenta();
}
function pintarCuenta() {
  const p = estado.perfil;
  $("#cuenta").innerHTML = p
    ? `<span class="quien">${esc(p.nombre)}</span><span class="etiqueta-rol">${p.rol === "dueno" ? "Dueño" : "Calificador"}</span>
       <button class="btn blanco chico" id="btn-salir">Salir</button>`
    : `<button class="btn blanco" id="btn-entrar">Entrar</button>`;
}
$("#cuenta").addEventListener("click", async (e) => {
  if (e.target.id === "btn-entrar") dialogoCuenta("entrar");
  if (e.target.id === "btn-salir") { await sb.auth.signOut(); toast("Sesión cerrada"); }
});

function dialogoCuenta(modo, rol = "calificador") {
  const crear = modo === "crear";
  abrirDialogo(`
    <div class="hero"><img class="checo chico" src="checo.svg" alt=""><h2>${crear ? "Crea tu cuenta" : "Entra a Chécalo"}</h2></div>
    <form class="form" id="f-cuenta">
      ${crear ? `
        <div class="roles" style="margin:4px 0">
          <label class="rol-card dueno"><input type="radio" name="rol" value="dueno" ${rol === "dueno" ? "checked" : ""}> <b>Tengo un negocio</b><small>Publico mi puesto y respondo</small></label>
          <label class="rol-card calif"><input type="radio" name="rol" value="calificador" ${rol !== "dueno" ? "checked" : ""}> <b>Quiero calificar</b><small>Opino, subo fotos, califico</small></label>
        </div>
        <label>Tu nombre o apodo <input name="nombre" required minlength="2" maxlength="40" placeholder="Ej. Doña Lupe"></label>` : ""}
      <label>Correo <input name="correo" type="email" required autocomplete="email"></label>
      <label>Contraseña <input name="clave" type="password" required minlength="6" autocomplete="${crear ? "new-password" : "current-password"}"></label>
      <button class="btn rosa" type="submit">${crear ? "Crear cuenta" : "Entrar"}</button>
      <p style="margin:0;text-align:center">${crear ? "¿Ya tienes cuenta?" : "¿Nuevo aquí?"}
        <button type="button" class="btn fantasma chico" id="cambiar-modo">${crear ? "Entrar" : "Crear cuenta"}</button></p>
    </form>`);
  $("#cambiar-modo").onclick = () => dialogoCuenta(crear ? "entrar" : "crear", rol);
  $("#f-cuenta").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const correo = f.get("correo"), clave = f.get("clave");
    if (crear) {
      const { data, error } = await sb.auth.signUp({ email: correo, password: clave, options: { data: { rol: f.get("rol"), nombre: f.get("nombre") } } });
      if (error) return toast(error.message);
      cerrarDialogo();
      toast(data.session ? "¡Bienvenido a Chécalo!" : "Revisa tu correo para confirmar la cuenta");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email: correo, password: clave });
      if (error) return toast("Correo o contraseña incorrectos");
      cerrarDialogo(); toast("¡Hola de nuevo!");
    }
  };
}

/* ───────── panel de inicio ───────── */
function distancia(a, b) {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const FUNCIONES = [
  ["pin", "Encuentra", "31 mil negocios de barrio", "mapa"],
  ["estrella", "Califica", "qué tan bueno y qué tan rápido", "demo"],
  ["camara", "Fotos", "sube fotos de tu visita", "demo"],
  ["chat", "Réplica", "el dueño puede responder", "demo"],
  ["pulgar", "¿Creíble?", "vota si una opinión es real", "demo"],
  ["medalla", "Reputación", "conoce a quien califica", "rep"],
  ["tienda", "Tu negocio", "publica horario y servicios", "registro"],
  ["campana", "Al instante", "avisos en tiempo real", "demo"],
];
const DEMO_NEGOCIO = "Tacos El Ejemplo (demo)", DEMO_CALIFICADOR = "00000000-0000-4000-a000-000000000002";
const notaDe = (n) => (n.num_calificaciones ? (+n.calidad_prom + +n.rapidez_prom) / 2 : 0);
const vacioMascota = (txt) => `<div class="cargando"><img class="checo" src="checo.svg" alt="">${txt}</div>`;

function pintarInicio() {
  estado.abierto = null;
  const p = estado.perfil;
  const pest = estado.pestana || "explorar";
  const mios = p?.rol === "dueno" ? estado.negocios.filter((n) => n.dueno_id === yo()) : [];
  const totalCalif = estado.negocios.reduce((s, n) => s + (n.num_calificaciones || 0), 0);
  let cuerpo = "";
  if (pest === "explorar") {
    let base = visibles();
    if (estado.cerca) base = base.map((n) => ({ ...n, _dist: distancia(estado.cerca, n) })).sort((a, b) => a._dist - b._dist);
    else base = base.sort((a, b) => (b.num_calificaciones - a.num_calificaciones) || (notaDe(b) - notaDe(a)));
    cuerpo = `
      ${!estado.filtro && !estado.categoria && !estado.cerca ? `
        <h3 class="seccion">Lo que puedes hacer</h3>
        <div class="funciones">${FUNCIONES.map(([e, ti, d, a]) => `<button class="funcion" data-acc="fn-${a}" title="${d}"><span>${ico(e)}</span><b>${ti}</b><small>${d}</small></button>`).join("")}</div>
        <button class="btn rosa ancho" data-acc="fn-demo">${ico("lupa")} Ver un negocio de ejemplo</button>` : ""}
      ${!p ? `
        <div class="roles">
          <button class="rol-card dueno" data-acc="crear-dueno"><b>${ico("tienda")} Tengo un negocio</b><small>Publica tu ubicación, horario y servicios</small></button>
          <button class="rol-card calif" data-acc="crear-calif"><b>${ico("estrella")} Quiero calificar</b><small>Opina, sube fotos y gana reputación</small></button>
        </div>` : ""}
      ${p?.rol === "dueno" ? `
        <h3 class="seccion">${ico("tienda")} Mis negocios</h3>
        ${mios.length ? `<ul class="lista">${mios.map((n) => itemHtml(n)).join("")}</ul>` : `<p class="vacio">Aún no tienes negocios. Registra el tuyo o búscalo en el mapa y reclámalo.</p>`}
        <button class="btn turquesa" data-acc="registrar">+ Registrar mi negocio</button>` : ""}
      ${p?.rol === "calificador" ? `<button class="btn rosa" data-acc="mi-rep">${ico("medalla")} Ver mi reputación</button>` : ""}
      <h3 class="seccion">${ico(estado.cerca ? "pin" : estado.filtro || estado.categoria ? "lupa" : "pin")} ${estado.cerca ? "Lo más cerca de ti" : estado.filtro || estado.categoria ? "Resultados" : "Negocios en el mapa"} <small style="color:var(--gris);font-weight:400">(${base.length.toLocaleString("es-MX")})</small></h3>
      <ul class="lista">${base.slice(0, estado.mostrar || 30).map((n) => itemHtml(n)).join("") || `<li class="vacio">No encontré negocios con ese filtro.</li>`}</ul>
      ${base.length > (estado.mostrar || 30) ? `<button class="btn fantasma ancho mas" data-acc="mas">Ver más negocios</button>` : ""}`;
  } else if (pest === "top") {
    const top = estado.negocios.filter((n) => n.num_calificaciones > 0)
      .sort((a, b) => (notaDe(b) - notaDe(a)) || (b.num_calificaciones - a.num_calificaciones)).slice(0, 20);
    cuerpo = top.length ? `<h3 class="seccion">${ico("trofeo")} Los mejor calificados</h3><ul class="lista">${top.map((n, i) => itemHtml(n, i)).join("")}</ul>`
      : vacioMascota("Todavía no hay calificaciones.<br>¡Sé el primero en calificar un negocio!");
  } else {
    cuerpo = `<div id="lista-calif">${vacioMascota("Buscando calificadores…")}</div>`;
    setTimeout(cargarCalificadores, 0);
  }
  $("#panel-cuerpo").innerHTML = `
    <div class="hero entrar">
      <button class="checo-btn" data-acc="checo" title="¡Tócame!"><img class="checo" src="checo.svg" alt="Checo, la lupa de Chécalo"></button>
      <div class="globo" id="globo"></div>
      <div>
        <h2>${p ? `¡Qué onda, ${esc(p.nombre)}!` : "¡Chécalo antes de ir!"}</h2>
        <p>Califica <b>qué tan bueno</b> y <b>qué tan rápido</b> atienden los <b>pequeños negocios de tu barrio</b>: puestos, barberías, estéticas y más.</p>
      </div>
    </div>
    <div class="contadores entrar">
      <div><b data-cuenta="${estado.negocios.length}">0</b><small>negocios</small></div>
      <div><b data-cuenta="${totalCalif}">0</b><small>calificaciones</small></div>
      <div><b data-cuenta="${estado.vecinos}">0</b><small>vecinos</small></div>
    </div>
    <div class="tabs">
      <button class="tab ${pest === "explorar" ? "activo" : ""}" data-acc="tab" data-tab="explorar">${ico("pin")} Explorar</button>
      <button class="tab ${pest === "top" ? "activo" : ""}" data-acc="tab" data-tab="top">${ico("trofeo")} Top</button>
      <button class="tab ${pest === "calif" ? "activo" : ""}" data-acc="tab" data-tab="calif">${ico("medalla")} Ranking</button>
    </div>
    ${cuerpo}`;
  animarContadores();
}
async function cargarCalificadores() {
  const { data, error } = await sb.from("reputacion").select("*").gt("num_calificaciones", 0)
    .order("credibilidad_pct", { ascending: false, nullsFirst: false }).order("num_calificaciones", { ascending: false }).limit(20);
  const caja = $("#lista-calif"); if (!caja) return;
  if (error || !data?.length) { caja.innerHTML = vacioMascota("Aún no hay calificadores.<br>¡Crea tu cuenta y estrena el ranking!"); return; }
  const tono = (r) => (r.buenas / r.num_calificaciones >= 0.7 ? "😊" : r.malas / r.num_calificaciones >= 0.5 ? "😤" : "⚖️");
  caja.innerHTML = `<h3 class="seccion">${ico("medalla")} Calificadores más creíbles</h3><ul class="lista">${data.map((r, i) => `
    <li class="item" data-acc="rep" data-autor="${r.id}">
      <span class="bola" style="--c:${i < 3 ? "#FFC300" : ROSA}">${ico("medalla")}</span>
      <span class="txt"><b>${esc(r.nombre)}</b><small>${r.num_calificaciones} calificaciones · ${r.credibilidad_pct != null ? r.credibilidad_pct + "% creíble" : "sin votos aún"}</small></span>
      <span class="nota">${tono(r)}</span></li>`).join("")}</ul>`;
}
function animarContadores() {
  const els = [...document.querySelectorAll("[data-cuenta]")];
  const fmt = (v) => Math.round(v).toLocaleString("es-MX");
  if (estado.contadoresListos || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach((el) => (el.textContent = fmt(+el.dataset.cuenta))); return;
  }
  estado.contadoresListos = true;
  const t0 = performance.now(), dur = 1100;
  const paso = (t) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    els.forEach((el) => (el.textContent = fmt(+el.dataset.cuenta * e)));
    if (k < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
function confeti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colores = ["#E4007C", "#FFC300", "#00A6A6", "#FF6B00", "#7B2CBF", "#2BA84A"];
  const c = document.createElement("div"); c.className = "confeti";
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("i");
    s.style.left = Math.random() * 100 + "vw";
    s.style.background = colores[i % colores.length];
    s.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
    s.style.setProperty("--t", (1.2 + Math.random() * 1.2) + "s");
    s.style.animationDelay = Math.random() * 0.3 + "s";
    c.appendChild(s);
  }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3000);
}
function pulsar(id) {
  const el = marcadores.get(id)?.getElement()?.querySelector(".pin");
  if (!el) return;
  el.classList.remove("pulso"); void el.offsetWidth; el.classList.add("pulso");
}
function itemHtml(n, rango) {
  const k = cat(n.categoria);
  const medalla = rango != null ? `<b class="rango">${rango + 1}</b>` : ico(k.e);
  const dist = n._dist != null ? `<span class="dist">${n._dist < 1000 ? Math.round(n._dist) + " m" : (n._dist / 1000).toFixed(1) + " km"}</span> · ` : "";
  return `<li class="item" data-id="${n.id}">
    <span class="bola" style="--c:${k.c}">${medalla}</span>
    <span class="txt"><b>${esc(bonito(n.nombre))}</b><small>${dist}${esc(n.categoria)} · ${esc(n.colonia || n.municipio || "")}</small></span>
    <span class="nota">${n.num_calificaciones ? `★ ${notaDe(n).toFixed(1)}` : "Nuevo"}</span>
  </li>`;
}
$("#panel").addEventListener("click", async (e) => {
  const it = e.target.closest(".item[data-id]");
  if (it) { const id = +it.dataset.id; abrirFicha(id); const m = marcadores.get(id); if (m) capa.zoomToShowLayer(m, () => pulsar(id)); return; }
  const b = e.target.closest("[data-acc]"); if (!b) return;
  const acc = b.dataset.acc, id = +b.dataset.id || null;
  if (acc === "crear-dueno") dialogoCuenta("crear", "dueno");
  if (acc === "crear-calif") dialogoCuenta("crear", "calificador");
  if (acc === "registrar") dialogoNegocio();
  if (acc === "mi-rep") dialogoReputacion(yo());
  if (acc === "volver") pintarInicio();
  if (acc === "mas") { estado.mostrar = (estado.mostrar || 30) + 30; pintarInicio(); }
  if (acc === "fn-demo") abrirDemo();
  if (acc === "fn-rep") dialogoReputacion(DEMO_CALIFICADOR);
  if (acc === "fn-mapa") { $("#mapa").scrollIntoView({ behavior: "smooth" }); toast("Toca una burbuja para ver los negocios de esa zona"); }
  if (acc === "fn-registro") { if (estado.perfil?.rol === "dueno") dialogoNegocio(); else dialogoCuenta("crear", "dueno"); }
  if (acc === "checo") hablarCheco();
  if (acc === "tab") { estado.pestana = b.dataset.tab; pintarInicio(); }
  if (acc === "calificar") dialogoCalificar(id);
  if (acc === "editar") dialogoNegocio(estado.porId.get(id));
  if (acc === "reclamar") reclamar(id);
  if (acc === "rep") dialogoReputacion(b.dataset.autor);
  if (acc === "votar") votar(id, b.dataset.v === "1", b.classList.contains("activo"));
  if (acc === "replicar") dialogoReplica(id, b.dataset.texto || "");
  if (acc === "como-llegar") { const n = estado.porId.get(id); window.open(`https://www.google.com/maps/dir/?api=1&destination=${n.lat},${n.lon}`, "_blank"); }
});

/* ───────── ficha del negocio ───────── */
async function abrirFicha(id) {
  estado.abierto = id;
  await refrescarNegocio(id);
  if (estado.abierto !== id) return;
  const n = estado.porId.get(id); if (!n) return;
  const k = cat(n.categoria);
  const { data: ops } = await sb.from("opiniones").select("*").eq("negocio_id", id).order("creado", { ascending: false });
  const autores = [...new Set((ops || []).map((o) => o.autor_id))];
  const reps = new Map();
  if (autores.length) {
    const { data } = await sb.from("reputacion").select("*").in("id", autores);
    (data || []).forEach((r) => reps.set(r.id, r));
  }
  let misVotos = new Map();
  if (yo() && ops?.length) {
    const { data } = await sb.from("votos").select("calificacion_id,creible").eq("votante_id", yo()).in("calificacion_id", ops.map((o) => o.id));
    misVotos = new Map((data || []).map((v) => [v.calificacion_id, v.creible]));
  }
  if (estado.abierto !== id) return;
  const p = estado.perfil;
  const soyDueno = yo() && n.dueno_id === yo();
  const yaCalifique = (ops || []).some((o) => o.autor_id === yo());
  const medidor = (et, v, color) => `
    <div class="medidor"><div class="et">${et}</div>
      <div class="val" style="color:${color}">${v ? (+v).toFixed(1) : "—"}<small style="font-size:1rem;color:var(--gris)"> /5</small></div>
      <div class="barra-n"><i style="width:${(v || 0) * 20}%;background:${color}"></i></div></div>`;
  $("#panel-cuerpo").innerHTML = `
    <button class="btn fantasma chico" data-acc="volver" style="color:var(--rosa);margin-bottom:10px">← Volver</button>
    ${/\(demo\)/.test(n.nombre) ? `<div class="aviso-demo">🧪 Negocio <b>ficticio</b> de demostración: así se ve Chécalo cuando los vecinos califican, el dueño responde y la comunidad vota.</div>` : ""}
    <div class="ficha-top entrar" style="--c:${k.c}">
      <h2>${ico(k.e)} ${esc(bonito(n.nombre))}</h2>
      <div class="meta">${esc(n.categoria)}${n.mercado ? " · " + esc(n.mercado) : ""}</div>
      <span class="pildora">${n.num_calificaciones} calificaci${n.num_calificaciones === 1 ? "ón" : "ones"}</span>
      ${n.tipo_establecimiento ? `<span class="pildora">${esc(n.tipo_establecimiento)}</span>` : ""}
      ${n.dueno_id ? `<span class="pildora">✔ Dueño verificado en Chécalo</span>` : `<span class="pildora">Dato de arranque DENUE</span>`}
    </div>
    ${n.foto_path ? `<img src="${esc(fotoUrl(n.foto_path))}" alt="" style="width:100%;border-radius:16px;margin-bottom:12px;max-height:220px;object-fit:cover">` : ""}
    <div class="medidores">${medidor("¿Qué tan bueno?", n.calidad_prom, "var(--rosa)")}${medidor("¿Qué tan rápido?", n.rapidez_prom, "var(--turquesa)")}</div>
    <div class="fila">
      ${p?.rol === "calificador" && !soyDueno ? `<button class="btn rosa" data-acc="calificar" data-id="${id}">${ico(yaCalifique ? "lapiz" : "estrella")} ${yaCalifique ? "Cambiar mi calificación" : "Calificar"}</button>` : ""}
      ${!p ? `<button class="btn rosa" data-acc="crear-calif">${ico("estrella")} Crea tu cuenta para calificar</button>` : ""}
      ${soyDueno ? `<button class="btn turquesa" data-acc="editar" data-id="${id}">${ico("lapiz")} Editar mi negocio</button>` : ""}
      ${p?.rol === "dueno" && !n.dueno_id ? `<button class="btn turquesa" data-acc="reclamar" data-id="${id}">${ico("tienda")} Es mi negocio</button>` : ""}
      <button class="btn" data-acc="como-llegar" data-id="${id}">${ico("flecha")} Cómo llegar</button>
    </div>
    <h3 class="seccion">${ico("tienda")} Información</h3>
    <div class="info">
      ${n.horario ? `<p>🕒 <b>Horario:</b> ${esc(n.horario)}</p>` : ""}
      ${n.descripcion ? `<p>${esc(n.descripcion)}</p>` : ""}
      ${n.servicios?.length ? `<div class="servicios">${n.servicios.map((s) => `<span>${esc(s)}</span>`).join("")}</div>` : ""}
      ${n.actividad ? `<p style="color:var(--gris)">${esc(n.actividad)}</p>` : ""}
      <p>📍 ${esc([n.direccion, n.colonia, n.municipio].filter(Boolean).join(", "))}</p>
    </div>
    <h3 class="seccion">${ico("chat")} Opiniones</h3>
    ${(ops || []).map((o) => opinionHtml(o, reps.get(o.autor_id), misVotos.get(o.id), soyDueno, n)).join("") || `<p class="vacio">Nadie ha calificado este negocio. ¡Sé el primero!</p>`}`;
}

function selloReputacion(r) {
  if (!r || r.votos_creible + r.votos_no_creible === 0) return `<span class="sello" style="background:var(--crema)">Sin votos aún</span>`;
  const pct = r.credibilidad_pct;
  const [bg, txt] = pct >= 70 ? ["var(--verde)", "Muy creíble"] : pct >= 40 ? ["var(--amarillo)", "Creíble a medias"] : ["var(--rojo)", "Poco creíble"];
  return `<span class="sello" style="background:${bg};color:${pct >= 40 && pct < 70 ? "var(--tinta)" : "#fff"}">${txt} · ${pct}%</span>`;
}

function opinionHtml(o, rep, miVoto, soyDueno, n) {
  const puedoVotar = yo() && o.autor_id !== yo() && n.dueno_id !== yo();
  return `<div class="opinion">
    <div class="cab">
      <div><button class="autor" data-acc="rep" data-autor="${o.autor_id}">${esc(o.autor_nombre)}</button>${selloReputacion(rep)}</div>
      <small style="color:var(--gris)">${fecha(o.creado)}</small>
    </div>
    <div style="margin-top:6px">Bueno <span class="estrellas">${estrellas(o.calidad)}</span> · Rápido <span class="estrellas">${estrellas(o.rapidez)}</span></div>
    ${o.opinion ? `<p style="margin:6px 0 0">${esc(o.opinion)}</p>` : ""}
    ${o.foto_path ? `<img src="${esc(fotoUrl(o.foto_path))}" alt="Foto de ${esc(o.autor_nombre)}" loading="lazy">` : ""}
    <div class="votos">
      <small style="color:var(--gris)">¿Te parece creíble?</small>
      <button class="voto si ${miVoto === true ? "activo" : ""}" data-acc="votar" data-id="${o.id}" data-v="1" ${puedoVotar ? "" : "disabled"}>${ico("pulgar")} ${o.votos_creible}</button>
      <button class="voto no ${miVoto === false ? "activo" : ""}" data-acc="votar" data-id="${o.id}" data-v="0" ${puedoVotar ? "" : "disabled"}>${ico("pulgar", "abajo")} ${o.votos_no_creible}</button>
    </div>
    ${o.replica ? `<div class="replica"><b>Respuesta del dueño:</b> ${esc(o.replica)}</div>` : ""}
    ${soyDueno ? `<button class="btn turquesa chico" style="margin-top:8px" data-acc="replicar" data-id="${o.id}" data-texto="${esc(o.replica || "")}">${o.replica ? "Editar respuesta" : "💬 Responder (derecho de réplica)"}</button>` : ""}
  </div>`;
}

/* ───────── acciones ───────── */
async function subirFoto(archivo) {
  if (!archivo || !archivo.size) return null;
  if (archivo.size > 5 * 1024 * 1024) { toast("La foto debe pesar menos de 5 MB"); return undefined; }
  const ext = (archivo.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const ruta = `${yo()}/${Date.now()}.${ext}`;
  const { error } = await sb.storage.from("fotos").upload(ruta, archivo, { contentType: archivo.type });
  if (error) { toast("No se pudo subir la foto: " + error.message); return undefined; }
  return ruta;
}

function selectorEstrellas(nombre, valor) {
  return `<div class="selector-estrellas" data-nombre="${nombre}">${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-v="${i}" class="${i <= valor ? "on" : ""}" aria-label="${i} estrellas">★</button>`).join("")}
    <input type="hidden" name="${nombre}" value="${valor || ""}"><span class="frase">${valor ? FRASES[nombre][valor - 1] : ""}</span></div>`;
}
const FRASES = {
  calidad: ["😖 Muy malo", "😕 Malo", "😐 Regular", "😋 Bueno", "🤩 ¡Buenísimo!"],
  rapidez: ["🐢 Lentísimo", "🐌 Lento", "⏱️ Normal", "⚡ Rápido", "🚀 ¡Volando!"],
};
document.addEventListener("click", (e) => {
  const b = e.target.closest(".selector-estrellas button"); if (!b) return;
  const cont = b.parentElement, v = +b.dataset.v;
  cont.querySelectorAll("button").forEach((x) => x.classList.toggle("on", +x.dataset.v <= v));
  cont.querySelector("input").value = v;
  const fr = cont.querySelector(".frase");
  if (fr) { fr.textContent = FRASES[cont.dataset.nombre][v - 1]; fr.classList.remove("pop"); void fr.offsetWidth; fr.classList.add("pop"); }
});

async function dialogoCalificar(id) {
  const n = estado.porId.get(id);
  const { data: previa } = await sb.from("calificaciones").select("*").eq("negocio_id", id).eq("autor_id", yo()).maybeSingle();
  abrirDialogo(`
    <h2 style="margin:0 0 4px;color:var(--rosa)">Califica a ${esc(bonito(n.nombre))}</h2>
    <form class="form" id="f-calif">
      <label>¿Qué tan bueno es? ${selectorEstrellas("calidad", previa?.calidad || 0)}</label>
      <label>¿Qué tan rápido atienden? ${selectorEstrellas("rapidez", previa?.rapidez || 0)}</label>
      <label>Tu opinión <textarea name="opinion" rows="3" maxlength="1000" placeholder="¿Qué pediste? ¿Cómo te atendieron?">${esc(previa?.opinion || "")}</textarea></label>
      <label>Foto (opcional) <input name="foto" type="file" accept="image/jpeg,image/png,image/webp"></label>
      <button class="btn rosa" type="submit">Publicar calificación</button>
    </form>`);
  $("#f-calif").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const calidad = +f.get("calidad"), rapidez = +f.get("rapidez");
    if (!calidad || !rapidez) return toast("Elige las estrellas de calidad y de rapidez");
    const foto = await subirFoto(f.get("foto")); if (foto === undefined) return;
    const fila = { negocio_id: id, autor_id: yo(), calidad, rapidez, opinion: f.get("opinion") || null };
    if (foto) fila.foto_path = foto;
    const { error } = await sb.from("calificaciones").upsert(fila, { onConflict: "negocio_id,autor_id" });
    if (error) return toast("No se pudo guardar: " + error.message);
    cerrarDialogo(); confeti(); toast("¡Gracias! Tu calificación ya se ve en el mapa");
    await refrescarNegocio(id); abrirFicha(id);
  };
}

function dialogoNegocio(n = null, coords = null) {
  const lat = coords?.lat ?? n?.lat ?? mapa.getCenter().lat, lon = coords?.lon ?? n?.lon ?? mapa.getCenter().lng;
  const opciones = Object.keys(CATS).map((k) => `<option ${n?.categoria === k ? "selected" : ""}>${esc(k)}</option>`).join("");
  abrirDialogo(`
    <h2 style="margin:0 0 4px;color:var(--turquesa)">${n ? "Edita tu negocio" : "Registra tu negocio"}</h2>
    <form class="form" id="f-neg">
      <label>Nombre del negocio <input name="nombre" required minlength="2" maxlength="120" value="${esc(n?.nombre || "")}" placeholder="Ej. Tacos El Güero"></label>
      <label>Tipo <select name="categoria">${opciones}</select></label>
      <label>Servicios (separados por coma) <input name="servicios" value="${esc((n?.servicios || []).join(", "))}" placeholder="Corte, barba, tinte"></label>
      <label>Horario habitual <input name="horario" maxlength="200" value="${esc(n?.horario || "")}" placeholder="Lunes a sábado, 8:00 a 15:00"></label>
      <label>Descripción <textarea name="descripcion" rows="3" maxlength="1000" placeholder="¿Qué te hace especial?">${esc(n?.descripcion || "")}</textarea></label>
      <label>Foto del negocio (opcional) <input name="foto" type="file" accept="image/jpeg,image/png,image/webp"></label>
      <div class="nota-mapa" id="ubic">📍 Ubicación: ${lat.toFixed(5)}, ${lon.toFixed(5)}</div>
      <div class="fila">
        <button type="button" class="btn chico" id="mi-ubic">📡 Usar mi ubicación</button>
        <button type="button" class="btn chico" id="en-mapa">🗺️ Elegir en el mapa</button>
      </div>
      <input type="hidden" name="lat" value="${lat}"><input type="hidden" name="lon" value="${lon}">
      <button class="btn turquesa" type="submit">${n ? "Guardar cambios" : "Publicar mi negocio"}</button>
    </form>`);
  const ponerUbic = (la, lo) => {
    $("#f-neg [name=lat]").value = la; $("#f-neg [name=lon]").value = lo;
    $("#ubic").textContent = `📍 Ubicación: ${(+la).toFixed(5)}, ${(+lo).toFixed(5)}`;
  };
  $("#mi-ubic").onclick = () => navigator.geolocation?.getCurrentPosition(
    (p) => { ponerUbic(p.coords.latitude, p.coords.longitude); mapa.setView([p.coords.latitude, p.coords.longitude], 17); },
    () => toast("No pude leer tu ubicación; elígela en el mapa"));
  $("#en-mapa").onclick = () => {
    const borrador = Object.fromEntries(new FormData($("#f-neg")));
    cerrarDialogo(); toast("Toca el mapa donde está tu negocio");
    estado.eligiendoUbicacion = (la, lo) => {
      dialogoNegocio({ ...(n || {}), ...borrador, servicios: (borrador.servicios || "").split(",").map((s) => s.trim()).filter(Boolean) }, { lat: la, lon: lo });
    };
  };
  $("#f-neg").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const foto = await subirFoto(f.get("foto")); if (foto === undefined) return;
    const fila = {
      nombre: f.get("nombre"), categoria: f.get("categoria"),
      servicios: (f.get("servicios") || "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 20),
      horario: f.get("horario") || null, descripcion: f.get("descripcion") || null,
      lat: +f.get("lat"), lon: +f.get("lon"),
    };
    if (foto) fila.foto_path = foto;
    let res;
    if (n?.id) res = await sb.from("negocios").update(fila).eq("id", n.id).select("id").single();
    else res = await sb.from("negocios").insert({ ...fila, dueno_id: yo(), fuente: "registro" }).select("id").single();
    if (res.error) return toast("No se pudo guardar: " + res.error.message);
    if (pinTemporal) { pinTemporal.remove(); pinTemporal = null; }
    cerrarDialogo(); if (!n?.id) confeti(); toast(n?.id ? "Cambios guardados" : "¡Tu negocio ya está en el mapa!");
    await refrescarNegocio(res.data.id); pintarChips(); pintarMapa(); abrirFicha(res.data.id);
    mapa.setView([fila.lat, fila.lon], 17);
  };
}

async function reclamar(id) {
  const { error } = await sb.from("negocios").update({ dueno_id: yo() }).eq("id", id).is("dueno_id", null);
  if (error) return toast("No se pudo: " + error.message);
  await refrescarNegocio(id); pintarMapa(); toast("¡Listo! Ahora completa horario, servicios y descripción");
  dialogoNegocio(estado.porId.get(id));
}

async function votar(calificacionId, creible, yaActivo) {
  const q = yaActivo
    ? sb.from("votos").delete().eq("calificacion_id", calificacionId).eq("votante_id", yo())
    : sb.from("votos").upsert({ calificacion_id: calificacionId, votante_id: yo(), creible }, { onConflict: "calificacion_id,votante_id" });
  const { error } = await q;
  if (error) return toast("No se pudo votar: " + error.message);
  if (estado.abierto) abrirFicha(estado.abierto);
}

function dialogoReplica(calificacionId, texto) {
  abrirDialogo(`
    <h2 style="margin:0 0 4px;color:var(--turquesa)">Tu respuesta</h2>
    <p style="margin:0 0 10px;color:var(--gris)">Tienes derecho de réplica: explica tu versión con respeto.</p>
    <form class="form" id="f-rep">
      <textarea name="texto" rows="4" maxlength="1000" required>${esc(texto)}</textarea>
      <button class="btn turquesa" type="submit">Publicar respuesta</button>
    </form>`);
  $("#f-rep").onsubmit = async (e) => {
    e.preventDefault();
    const t = new FormData(e.target).get("texto");
    const { error } = await sb.from("replicas").upsert({ calificacion_id: calificacionId, dueno_id: yo(), texto: t }, { onConflict: "calificacion_id" });
    if (error) return toast("No se pudo publicar: " + error.message);
    cerrarDialogo(); toast("Respuesta publicada"); if (estado.abierto) abrirFicha(estado.abierto);
  };
}

async function dialogoReputacion(id) {
  const { data: r } = await sb.from("reputacion").select("*").eq("id", id).maybeSingle();
  if (!r) return toast("No encontré ese perfil");
  const n = r.num_calificaciones;
  const pct = (x) => (n ? Math.round((100 * x) / n) : 0);
  const tono = !n ? "Aún no califica" : r.buenas / n >= 0.7 ? "😊 Casi siempre da buenas calificaciones" : r.malas / n >= 0.5 ? "😤 Muy exigente: suele calificar bajo" : "⚖️ Equilibrado: da buenas y malas";
  const frec = r.ultimos_30_dias >= 8 ? "🔥 Califica muy seguido" : r.ultimos_30_dias >= 2 ? "📅 Califica seguido" : n ? "🐢 Califica de vez en cuando" : "—";
  const votos = r.votos_creible + r.votos_no_creible;
  abrirDialogo(`
    <div class="rep-top">
      <h2>${esc(r.nombre)}</h2>
      <div>${r.rol === "dueno" ? "Dueño de negocio" : "Calificador"} · en Chécalo desde ${fecha(r.miembro_desde)}</div>
    </div>
    <div class="cifras">
      <div class="cifra"><b>${n}</b><small>calificaciones</small></div>
      <div class="cifra"><b>${r.ultimos_30_dias}</b><small>últimos 30 días</small></div>
      <div class="cifra"><b>${r.credibilidad_pct ?? "—"}${r.credibilidad_pct != null ? "%" : ""}</b><small>credibilidad</small></div>
    </div>
    <h3 class="seccion" style="margin-top:0">Tono de sus calificaciones</h3>
    <div class="tono">
      <i style="width:${pct(r.buenas)}%;background:var(--verde)"></i>
      <i style="width:${pct(r.neutras)}%;background:var(--amarillo)"></i>
      <i style="width:${pct(r.malas)}%;background:var(--rojo)"></i>
    </div>
    <div class="leyenda">
      <span style="--c:var(--verde)">Buenas ${r.buenas}</span>
      <span style="--c:var(--amarillo)">Neutras ${r.neutras}</span>
      <span style="--c:var(--rojo)">Malas ${r.malas}</span>
    </div>
    <p><b>${tono}</b><br>${frec}</p>
    <p>${votos ? `De <b>${votos}</b> votos de otros usuarios, <b>${r.votos_creible}</b> dicen que sus opiniones son creíbles y <b>${r.votos_no_creible}</b> que son poco creíbles.` : "Todavía nadie ha votado si sus opiniones son creíbles."}</p>`);
}

/* ───────── interacción extra ───────── */
$("#btn-sorpresa").innerHTML = `${ico("dado")} Sorpréndeme`;
$("#btn-cerca").innerHTML = `${ico("pin")} Cerca de mí`;

$("#btn-sorpresa").onclick = (e) => {
  const lista = visibles(); if (!lista.length) return toast("No hay negocios con ese filtro");
  const n = lista[Math.floor(Math.random() * lista.length)];
  const b = e.currentTarget; b.classList.remove("girando"); void b.offsetWidth; b.classList.add("girando");
  toast(`¡Te tocó ${bonito(n.nombre)}!`);
  mapa.flyTo([n.lat, n.lon], 18, { duration: 1.4 });
  mapa.once("moveend", () => { const m = marcadores.get(n.id); if (m) capa.zoomToShowLayer(m, () => pulsar(n.id)); });
  abrirFicha(n.id);
};

let pinYo = null;
$("#btn-cerca").onclick = () => {
  if (!navigator.geolocation) return toast("Tu navegador no comparte tu ubicación");
  toast("📡 Buscando dónde estás…");
  navigator.geolocation.getCurrentPosition((pos) => {
    estado.cerca = { lat: pos.coords.latitude, lon: pos.coords.longitude };
    if (pinYo) pinYo.remove();
    pinYo = L.marker([estado.cerca.lat, estado.cerca.lon], { icon: L.divIcon({ className: "", html: '<div class="yo"></div>', iconSize: [22, 22] }), title: "Tú estás aquí" }).addTo(mapa);
    mapa.flyTo([estado.cerca.lat, estado.cerca.lon], 15, { duration: 1.2 });
    estado.pestana = "explorar"; pintarInicio(); toast("📍 Estos son los negocios más cerca de ti");
  }, () => toast("No pude leer tu ubicación"), { enableHighAccuracy: true, timeout: 10000 });
};

$("#panel").addEventListener("mouseover", (e) => {
  const it = e.target.closest(".item[data-id]");
  if (it && it.dataset.id !== estado.hover) { estado.hover = it.dataset.id; pulsar(+it.dataset.id); }
});

/* ───────── ¿Cómo funciona? ───────── */
function dialogoComoFunciona() {
  abrirDialogo(`
    <div class="hero"><img class="checo chico" src="checo.svg" alt=""><h2>¿Cómo funciona Chécalo?</h2></div>
    <p class="lead">Chécalo es para los <b>pequeños negocios de tu barrio</b> —puestos callejeros, barberías, estéticas, lavanderías, bolerías— que casi nunca aparecen en las apps de reseñas.</p>
    <div class="collage">
      <img src="img/puesto-tacos.jpg" alt="Letreros de un puesto de tacos bajo un toldo rojo">
      <img src="img/barberia.jpg" alt="Fachada de una barbería de barrio">
      <img src="img/dulces.jpg" alt="Puesto de dulces típicos mexicanos">
    </div>
    <small class="credito">Pequeños negocios como estos. Fotos: Ali Alcántara y Alex Quezada (Pexels); «Dulces típicos de México», Mariana Muñiz,
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, Wikimedia Commons.</small>
    <ol class="pasos">
      <li><b>${ico("lupa")} Encuentra</b> un negocio en el mapa: ya hay más de 31 mil de la Ciudad de México.</li>
      <li><b>${ico("estrella")} Califica</b> qué tan bueno y qué tan rápido es; deja tu opinión y una foto.</li>
      <li><b>${ico("chat")} El dueño responde</b> y la comunidad vota si cada opinión es creíble.</li>
      <li><b>${ico("medalla")} Gana reputación</b>: se ve si calificas bueno, neutro o malo y qué tan creíble eres.</li>
    </ol>
    <div class="fila"><button class="btn rosa" id="ver-demo">${ico("lupa")} Ver un negocio de ejemplo</button><button class="btn" id="cf-cuenta">Crear cuenta</button></div>`);
  $("#ver-demo").onclick = () => { cerrarDialogo(); abrirDemo(); };
  $("#cf-cuenta").onclick = () => dialogoCuenta("crear");
}
function abrirDemo() {
  const n = estado.negocios.find((x) => x.nombre === DEMO_NEGOCIO);
  if (!n) return toast("El ejemplo todavía no carga");
  mapa.flyTo([n.lat, n.lon], 18, { duration: 1.2 });
  mapa.once("moveend", () => { const m = marcadores.get(n.id); if (m) capa.zoomToShowLayer(m, () => pulsar(n.id)); });
  abrirFicha(n.id);
}
$("#btn-ayuda").onclick = dialogoComoFunciona;

/* ───────── Traducción automática ───────── */
let traductorListo = null;
function cargarTraductor() {
  if (traductorListo) return traductorListo;
  traductorListo = new Promise((ok, mal) => {
    window.initTraductor = () => { new google.translate.TranslateElement({ pageLanguage: "es", autoDisplay: false }, "traductor"); ok(); };
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=initTraductor";
    s.onerror = () => { traductorListo = null; mal(new Error("sin traductor")); };
    document.head.appendChild(s);
  });
  return traductorListo;
}
async function traducir(lang) {
  if (lang === "es") {
    localStorage.removeItem("checalo_idioma");
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${location.hostname}`;
    location.reload(); return;
  }
  toast("🌐 Traduciendo…");
  try { await cargarTraductor(); } catch { return toast("No pude cargar el traductor"); }
  for (let i = 0; i < 50; i++) {
    const combo = document.querySelector(".goog-te-combo");
    if (combo && combo.options.length > 1) {
      combo.value = lang; combo.dispatchEvent(new Event("change"));
      localStorage.setItem("checalo_idioma", lang); return;
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  toast("El traductor no respondió; intenta de nuevo");
}
$("#idioma").onchange = (e) => traducir(e.target.value);
{
  const guardado = localStorage.getItem("checalo_idioma");
  if (guardado && guardado !== "es") { $("#idioma").value = guardado; cargarTraductor().catch(() => {}); }
}

/* ───────── Chat: pregúntale a Checo ───────── */
const CHAT_CATS = [
  ["Barbería", ["barber", "corte de pelo", "corte de cabello", "cortarme", "pelo", "barba", "fade", "rapar"]],
  ["Estética", ["estetic", "unas", "manicur", "pedicur", "maquilla", "peinado", "tinte", "cejas", "pestanas", "salon", "belleza", "alaciado"]],
  ["Lavandería", ["lavander", "lavar", "ropa", "tintorer", "planchad"]],
  ["Bolería", ["bole", "zapato", "calzado"]],
  ["Sanitarios y baños", ["bano", "sanitario", "regadera"]],
  ["Comida callejera", ["taco", "comida", "antojito", "quesadilla", "torta", "tamal", "elote", "comer", "garnacha", "pozole"]],
  ["Frutas y verduras", ["fruta", "verdura", "aguacate", "jitomate", "limon"]],
  ["Abarrotes", ["abarrote", "despensa", "semilla", "frijol", "arroz"]],
  ["Carnes y pescados", ["carne", "pollo", "pescado", "marisco", "camaron"]],
  ["Lácteos y huevo", ["leche", "queso", "huevo", "lacteo"]],
  ["Dulces y botanas", ["dulce", "botana", "papitas", "chocolate", "golosina"]],
  ["Bebidas", ["refresco", "bebida", "agua", "hielo", "cerveza", "vino", "licor"]],
];
const SUGERENCIAS = ["Barbería rápida en Coyoacán", "Uñas bien hechas en Iztapalapa", "Lavandería cerca de mí", "Los mejores tacos"];
const sinAcentos = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
let LUGARES = null;
function lugares() {
  if (LUGARES) return LUGARES;
  const m = new Map();
  for (const n of estado.negocios) for (const v of [n.municipio, n.colonia]) if (v && v.length >= 5) m.set(sinAcentos(v), v);
  LUGARES = [...m.entries()].sort((a, b) => b[0].length - a[0].length);
  return LUGARES;
}
function entender(txt) {
  const q = sinAcentos(txt);
  return {
    categoria: CHAT_CATS.find(([, ps]) => ps.some((p) => q.includes(p)))?.[0] || null,
    orden: /rapid|prisa|veloz|luego luego/.test(q) ? "rapidez" : "calidad",
    cerca: /cerca|cerquita|aqui|alrededor/.test(q),
    lugar: lugares().find(([k]) => new RegExp(`(^|\\W)${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\W|$)`).test(q))?.[1] || null,
  };
}
function ubicarme() {
  return new Promise((ok, mal) => {
    if (estado.cerca) return ok(estado.cerca);
    if (!navigator.geolocation) return mal(new Error("sin geolocalización"));
    navigator.geolocation.getCurrentPosition((p) => { estado.cerca = { lat: p.coords.latitude, lon: p.coords.longitude }; ok(estado.cerca); }, mal, { timeout: 10000 });
  });
}
function chatMsg(html, quien = "checo") {
  const caja = $("#chat-msgs");
  const d = document.createElement("div");
  d.className = `msg ${quien}`;
  d.innerHTML = quien === "checo" ? `<img src="checo.svg" alt=""><div class="burbuja-chat">${html}</div>` : `<div class="burbuja-chat">${html}</div>`;
  caja.appendChild(d); caja.scrollTop = caja.scrollHeight;
  return d;
}
async function preguntarChecho(texto) {
  chatMsg(esc(texto), "yo");
  const pensando = chatMsg('<span class="puntos"><i></i><i></i><i></i></span>');
  const e = entender(texto);
  if (!e.categoria && !e.lugar && !e.cerca) {
    pensando.remove();
    chatMsg(`No entendí qué buscas. Dime el tipo de negocio y, si quieres, dónde. Por ejemplo: <b>«barbería rápida en Coyoacán»</b> o <b>«lavandería cerca de mí»</b>.`);
    return;
  }
  let pos = null;
  if (e.cerca) pos = await ubicarme().catch(() => null);
  const { data, error } = await sb.rpc("recomendar", { p_categoria: e.categoria, p_texto: e.lugar, p_lat: pos?.lat ?? null, p_lon: pos?.lon ?? null, p_orden: e.orden, p_limite: 5 });
  pensando.remove();
  if (error) return chatMsg("Uy, no pude buscar ahorita: " + esc(error.message));
  if (!data?.length) return chatMsg(`No encontré ${esc(e.categoria || "negocios")}${e.lugar ? " en " + esc(e.lugar) : ""}${e.cerca ? " cerca de ti" : ""}. Prueba con otra zona.`);
  const que = `${e.categoria ? `<b>${esc(e.categoria)}</b>` : "negocios"}${e.lugar ? ` en <b>${esc(e.lugar)}</b>` : ""}${pos ? " cerca de ti" : e.cerca ? " (no pude leer tu ubicación)" : ""}`;
  const calificados = data.filter((r) => r.num_calificaciones > 0).length;
  chatMsg(`Te recomiendo estos ${que}, ordenados por <b>${e.orden === "rapidez" ? "rapidez" : "calidad"}</b>:
    <div class="recos">${data.map((r) => `
      <button class="reco" data-reco="${r.id}">
        <span class="bola">${ico(cat(r.categoria).e)}</span>
        <span class="txt"><b>${esc(bonito(r.nombre))}</b><small>${esc(r.colonia || r.municipio || "")}${r.distancia_m != null ? ` · ${r.distancia_m < 1000 ? Math.round(r.distancia_m) + " m" : (r.distancia_m / 1000).toFixed(1) + " km"}` : ""}</small></span>
        <span class="nota">${r.num_calificaciones ? `★ ${(+(e.orden === "rapidez" ? r.rapidez_prom : r.calidad_prom)).toFixed(1)}<small>${r.num_calificaciones} op.</small>` : "Nuevo"}</span>
      </button>`).join("")}</div>
    <small class="nota-chat">${calificados ? "Uso un promedio ajustado: un 5 de una sola opinión no le gana a un 4.7 de veinte." : "Todavía nadie los califica: ¡sé el primero!"}</small>`);
}
function abrirChat() {
  $("#chat").hidden = false; $("#chat-abrir").hidden = true;
  if (!$("#chat-msgs").children.length) {
    chatMsg("¡Hola! Soy Checo. Dime qué buscas y te recomiendo según las calificaciones de los vecinos.");
    $("#chat-sug").innerHTML = SUGERENCIAS.map((s) => `<button type="button" class="sug">${esc(s)}</button>`).join("");
  }
  $("#chat-input").focus();
}
$("#chat-abrir").innerHTML = `<img src="checo.svg" alt=""><span class="chat-ico">${ico("chat")}</span><span>Pregúntale a Checo</span>`;
$("#chat-abrir").onclick = abrirChat;
$("#chat-cerrar").onclick = () => { $("#chat").hidden = true; $("#chat-abrir").hidden = false; };
$("#chat-form").onsubmit = (e) => { e.preventDefault(); const v = $("#chat-input").value.trim(); if (!v) return; $("#chat-input").value = ""; preguntarChecho(v); };
$("#chat-sug").onclick = (e) => { const b = e.target.closest(".sug"); if (b) preguntarChecho(b.textContent); };
$("#chat-msgs").onclick = (e) => {
  const b = e.target.closest("[data-reco]"); if (!b) return;
  const id = +b.dataset.reco, n = estado.porId.get(id);
  if (n) { mapa.flyTo([n.lat, n.lon], 18, { duration: 1.2 }); mapa.once("moveend", () => { const m = marcadores.get(id); if (m) capa.zoomToShowLayer(m, () => pulsar(id)); }); }
  abrirFicha(id);
  if (matchMedia("(max-width: 860px)").matches) { $("#chat").hidden = true; $("#chat-abrir").hidden = false; }
};

/* ───────── Checo habla ───────── */
function tipsDeCheco() {
  const cuenta = (campo) => {
    const c = {}; estado.negocios.forEach((n) => { if (n[campo]) c[n[campo]] = (c[n[campo]] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1])[0] || ["", 0];
  };
  const [cat1, ncat] = cuenta("categoria"), [mun1, nmun] = cuenta("municipio");
  const semi = estado.negocios.filter((n) => n.tipo_establecimiento === "Semifijo").length;
  return [
    `¡Hola! Soy Checo 👋 Tócame cuando quieras un tip.`,
    `Hay ${ncat.toLocaleString("es-MX")} negocios de ${cat1} en el mapa 🥑`,
    `${mun1} es donde hay más negocios: ${nmun.toLocaleString("es-MX")} 📍`,
    `${semi} negocios son semifijos: ¡puestos de verdad! 🏪`,
    `Toca 🎲 Sorpréndeme y te llevo a un negocio al azar.`,
    `¿Te atendieron volando 🚀 o a paso de tortuga 🐢? Califica la rapidez.`,
    `Si una opinión te parece inventada, vota 👎 poco creíble.`,
    `Los dueños tienen derecho de réplica: también pueden responder 💬`,
    `Los calificadores más creíbles suben al ranking ⭐`,
  ];
}
let tipN = 0, tipTimer = null;
function hablarCheco(primera = false) {
  const g = $("#globo"), img = document.querySelector(".checo-btn .checo");
  if (!g) return;
  const tips = tipsDeCheco();
  tipN = primera ? 0 : 1 + (tipN % (tips.length - 1));
  g.textContent = tips[tipN];
  g.classList.remove("ver"); void g.offsetWidth; g.classList.add("ver");
  if (img) { img.classList.remove("brinco"); void img.offsetWidth; img.classList.add("brinco"); }
  clearTimeout(tipTimer); tipTimer = setTimeout(() => g.classList.remove("ver"), 5500);
}

/* ───────── tiempo real ───────── */
sb.channel("cambios")
  .on("postgres_changes", { event: "*", schema: "public", table: "calificaciones" }, async (p) => {
    const id = p.new?.negocio_id || p.old?.negocio_id; if (!id) return;
    await refrescarNegocio(id);
    const n = estado.porId.get(id);
    if (p.eventType === "INSERT" && n && n.dueno_id && n.dueno_id === yo()) toast(`🔔 ¡Nueva calificación para ${n.nombre}!`);
    pulsar(id);
    if (estado.abierto === id) abrirFicha(id); else if (!estado.abierto) pintarInicio();
  })
  .on("postgres_changes", { event: "*", schema: "public", table: "replicas" }, () => { if (estado.abierto) abrirFicha(estado.abierto); })
  .on("postgres_changes", { event: "*", schema: "public", table: "votos" }, () => { if (estado.abierto) abrirFicha(estado.abierto); })
  .subscribe();

/* ───────── arranque ───────── */
sb.auth.onAuthStateChange((_ev, sesion) => {
  estado.sesion = sesion;
  setTimeout(async () => { await cargarPerfil(); pintarMapa(); estado.abierto ? abrirFicha(estado.abierto) : pintarInicio(); }, 0);
});
(async () => {
  const { data } = await sb.auth.getSession();
  estado.sesion = data.session;
  await cargarPerfil();
  const { count } = await sb.from("perfiles").select("id", { count: "exact", head: true });
  estado.vecinos = count || 0;
  await cargarNegocios();
  pintarInicio();
  if (!localStorage.getItem("checalo_visto")) { localStorage.setItem("checalo_visto", "1"); setTimeout(dialogoComoFunciona, 900); }
  else setTimeout(() => hablarCheco(true), 1800);
})();
