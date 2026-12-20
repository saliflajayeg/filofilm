(() => {
const C = window.FILOFILM, R = window.PROPORCIONES || {};
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const el = (t, p = {}, ...h) => { const n = Object.assign(document.createElement(t), p); n.append(...h); return n; };
const quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
const red = navigator.connection || {};
const ahorro = red.saveData || /2g/.test(red.effectiveType || "");
const conRaton = matchMedia("(hover:hover)").matches;

// Reproduce solo lo que se ve en pantalla
const alVer = (n, entra, sale, m = "0px") => new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? entra() : sale()), { rootMargin: m }).observe(n);

new IntersectionObserver(([e]) => $(".nav").classList.toggle("fija", !e.isIntersecting), { rootMargin: "-80px 0px 0px" }).observe($(".hero h1"));

const hv = $(".efe video");
hv.muted = true;
if (!quieto && !ahorro) alVer(hv, () => { if (!hv.src) hv.src = hv.dataset.src; hv.play().catch(() => {}); }, () => hv.pause());

/* Trabajos */
const muro = $("#muro");
const obras = C.trabajos.filter(o => R[o.id]);
obras.forEach(o => {
  const fig = el("figure", {}, el("img", { loading: "lazy", alt: "", src: `img/${o.id}.jpg` }));
  const b = el("button", { className: "obra", type: "button" }, fig, el("strong", { textContent: o.t }), el("span", { textContent: o.q }), el("span", { textContent: o.rol }));
  b.style.setProperty("--a", R[o.id]);
  b.classList.toggle("ancha", R[o.id] > 1);
  b.setAttribute("aria-label", `Ver ${o.t}, ${o.q}. ${o.rol}`);
  let v;
  const on = () => {
    if (!v) {
      v = el("video", { muted: true, loop: true, playsInline: true, src: `media/${o.id}-p.mp4` });
      v.onplaying = () => b.matches(":hover,:focus-visible") && b.classList.add("viva");
      fig.append(v);
    }
    v.play().catch(() => {});
  };
  const off = () => { b.classList.remove("viva"); if (v) v.pause(); };
  if (conRaton && !quieto && !ahorro) { b.onmouseenter = b.onfocus = on; b.onmouseleave = b.onblur = off; }
  b.onclick = () => abrir(o);
  o.b = b;
  muro.append(b);
});
$$(".filtros button").forEach(f => f.onclick = () => {
  const aplica = () => {
    $$(".filtros button").forEach(x => x.setAttribute("aria-pressed", x === f));
    obras.forEach(o => o.b.hidden = !!f.dataset.f && o.cat !== f.dataset.f);
  };
  document.startViewTransition && !quieto ? document.startViewTransition(aplica) : aplica();
});

/* Visor */
const visor = $("#visor"), vv = $("video", visor);
let actual;
function abrir(o) {
  actual = o;
  vv.poster = `img/${o.id}.jpg`;
  vv.src = `media/${o.id}.mp4`;
  $("strong", visor).textContent = o.t;
  $(".visor-p span").textContent = `${o.q}. ${o.rol}`;
  const enl = $(".visor-p a");
  enl.href = o.yt ? `https://www.youtube.com/watch?v=${o.id}` : `https://www.instagram.com/reel/${o.id}/`;
  enl.lastChild.textContent = o.yt ? "Ver completo en YouTube" : "Ver en Instagram";
  $("use", enl).setAttribute("href", o.yt ? "#i-yt" : "#i-ig");
  if (!visor.open) visor.showModal();
  vv.play().catch(() => {});
}
const mover = d => { const l = obras.filter(o => !o.b.hidden); abrir(l[(l.indexOf(actual) + d + l.length) % l.length]); };
$(".ant").onclick = () => mover(-1);
$(".sig").onclick = () => mover(1);
$(".cerrar").onclick = () => visor.close();
visor.onkeydown = e => { if (e.target === vv) return; if (e.key === "ArrowLeft") mover(-1); if (e.key === "ArrowRight") mover(1); };
visor.onclose = () => { vv.pause(); vv.removeAttribute("src"); vv.load(); actual.b.focus({ preventScroll: true }); };

/* Antes y después: un solo vídeo (sin color arriba, con color abajo) pintado en un canvas, así nunca se desincroniza */
const comp = $("#comp"), cv = $("canvas", comp), cx = cv.getContext("2d"), rango = $("input", comp);
const src = el("video", { muted: true, loop: true, playsInline: true, preload: "auto" });
const foto = new Image();
let toma, visible = false, pendiente = 0;
function pinta() {
  pendiente = 0;
  const s = src.readyState > 1 ? src : foto.complete && foto.naturalWidth ? foto : null;
  if (s) {
    const w = s.videoWidth || s.naturalWidth, h = (s.videoHeight || s.naturalHeight) / 2;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; document.documentElement.style.setProperty("--cr", w / h); }
    const x = w * rango.value / 100;
    cx.drawImage(s, 0, h, w, h, 0, 0, w, h);
    if (x > 0) cx.drawImage(s, 0, 0, x, h, 0, 0, x, h);
  }
  if (visible && !src.paused) pide();
}
function pide() { if (!pendiente) pendiente = requestAnimationFrame(pinta); }
rango.oninput = () => { comp.style.setProperty("--x", rango.value + "%"); pide(); };
foto.onload = src.onloadeddata = src.onplaying = pide;
function corre() {
  if (quieto || !toma) return;
  const u = `media/${toma.id}-c.mp4`;
  if (!src.src.endsWith(u)) src.src = u;
  src.play().catch(() => {});
}
function elige(t) {
  toma = t;
  $$(".tomas button").forEach(x => x.setAttribute("aria-pressed", x.textContent === t.n));
  src.pause(); src.removeAttribute("src"); src.load();
  foto.src = `img/${t.id}-c.jpg`;
  if (visible) corre();
}
window.TOMAS.forEach(t => $(".tomas").append(el("button", { type: "button", textContent: t.n, onclick: () => elige(t) })));
elige(window.TOMAS[innerWidth < 800 ? 1 : 0]);
alVer(comp, () => { visible = true; corre(); pide(); }, () => { visible = false; src.pause(); }, "120px");

/* Servicios */
const caja = $(".serv-img"), chips = $(".chips"), fTarifa = $(".f-tarifa");
const fcfa = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + " FCFA";
const chip = (name, value, ...h) => el("label", {}, el("input", { type: "radio", name, value }), el("span", {}, ...h));
// Al elegir servicio se ofrecen sus tarifas, si tiene más de una.
function tarifas(s) {
  const l = s.tarifas || [];
  fTarifa.hidden = l.length < 2;
  $(".chips", fTarifa).replaceChildren(...(l.length < 2 ? [] : l.map(([n, p]) => chip("tarifa", `${n}, ${fcfa(p)}`, n, el("b", { textContent: fcfa(p) })))));
}
window.SERVICIOS.forEach((s, i) => {
  const im = el("img", { loading: "lazy", alt: "", src: `img/${s.img}` });
  caja.append(im);
  const a = el("a", { className: "enlace", href: "#pedir", textContent: "Pedir " + s.pide });
  a.onclick = () => { $(`input[value="${s.t}"]`, chips).checked = true; tarifas(s); error("servicio", ""); };
  const art = el("article", { className: "serv" }, el("img", { loading: "lazy", alt: "", className: "serv-mini", src: `img/${s.img}` }), el("h3", { textContent: s.t }), el("p", { textContent: s.d }),
    s.tarifas ? el("dl", { className: "precios" }, ...s.tarifas.map(([n, p]) => { const [c, m] = fcfa(p).split(" "); return el("div", {}, el("dt", { textContent: n }), el("dd", {}, c, el("small", { textContent: " " + m }))); }))
      : el("p", { className: "consulta", textContent: "Tarifa a consultar" }), a);
  $(".serv-l").append(art);
  const activa = () => {
    if (art.classList.contains("on")) return;
    $$(".serv").forEach(x => x.classList.toggle("on", x === art));
    $$("img", caja).forEach(x => { x.classList.toggle("antes", x.classList.contains("on")); x.classList.toggle("on", x === im); });
  };
  art.onmouseenter = a.onfocus = activa;
  new IntersectionObserver(([e]) => e.isIntersecting && activa(), { rootMargin: "-45% 0px -50%" }).observe(art);
  if (!i) activa();
  const c = chip("servicio", s.t, s.t);
  $("input", c).onchange = () => tarifas(s);
  chips.append(c);
});

/* Solicitud */
const form = $("#form"), listo = $("#listo"), campos = form.elements;
function error(n, m) {
  $(`[data-e=${n}]`).textContent = m;
  const i = campos[n];
  if (i instanceof HTMLElement) m ? i.setAttribute("aria-invalid", "true") : i.removeAttribute("aria-invalid");
  return !m;
}
campos.fecha.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
form.oninput = e => { if ($(`[data-e=${e.target.name}]`)) error(e.target.name, ""); };
form.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  const ok = [
    error("servicio", d.servicio ? "" : "Elige un servicio."),
    error("nombre", d.nombre ? "" : "Escribe tu nombre."),
    error("telefono", d.telefono.replace(/\D/g, "").length >= 6 ? "" : "Escribe un teléfono válido.")
  ];
  if (ok.includes(false)) { [$("input", chips), campos.nombre, campos.telefono][ok.indexOf(false)].focus(); return; }
  const unica = window.SERVICIOS.find(s => s.t === d.servicio).tarifas;
  const filas = [["Servicio", d.servicio], ["Tarifa", d.tarifa || (unica && unica.length === 1 ? fcfa(unica[0][1]) : "")], ["Nombre", d.nombre], ["Teléfono", d.telefono], ["Fecha aproximada", d.fecha.split("-").reverse().join("/")], ["Lugar", d.lugar], ["Idea", d.idea]];
  const txt = "Hola, Bigbroh. Quiero pedir un servicio.\n\n" + filas.filter(f => f[1]).map(f => f.join(": ")).join("\n");
  $("pre", listo).textContent = txt;
  const aviso = $(".aviso", listo), acc = $(".acciones", listo);
  aviso.textContent = "";
  // Para quien no tenga programa de correo en el equipo.
  const copiar = el("button", { type: "button", className: "btn btn-l", textContent: "Copiar texto" });
  copiar.onclick = async () => {
    try { await navigator.clipboard.writeText(txt); aviso.textContent = `Copiado. Pégalo en un correo para ${C.correo}.`; }
    catch { aviso.textContent = `No se pudo copiar. Selecciona el texto y envíalo a ${C.correo}.`; }
  };
  acc.replaceChildren(
    ...(C.whatsapp ? [el("a", { className: "btn", target: "_blank", rel: "noopener", textContent: "Enviar por WhatsApp", href: `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}` })] : []),
    el("a", { className: C.whatsapp ? "btn btn-l" : "btn", textContent: "Enviar por correo", href: `mailto:${C.correo}?subject=${encodeURIComponent("Solicitud: " + d.servicio)}&body=${encodeURIComponent(txt.replace(/\n/g, "\r\n"))}` }),
    copiar
  );
  form.hidden = true;
  listo.hidden = false;
  listo.focus({ preventScroll: true });
  $(".pedir-f").scrollIntoView();
};
$(".volver").onclick = () => { listo.hidden = true; form.hidden = false; campos.nombre.focus(); };
})();
