// Datos que se pueden cambiar sin tocar el resto de la web.
window.FILOFILM = {
  // Número con prefijo, sin espacios ni "+", por ejemplo "240222000000".
  // Vacío = la solicitud se envía por correo. Con número, WhatsApp pasa a ser el botón principal.
  whatsapp: "",
  correo: "acacioovonoakoma@gmail.com",
  instagram: "yosoybigbroh_filofilm",

  // cat: musica | moda | marcas | cine
  // yt: true = el id es de YouTube; si no, es de Instagram.
  trabajos: [
    { id: "Yng45XtLzFM", yt: true, t: "Se Male", q: "Ch-B con El Esperado y Hustle Game pre Eno", rol: "Videoclip oficial", cat: "musica" },
    { id: "Dd37FdzMZQ5", t: "Regreso a casa", q: "Isabel, Miss Guinea Ecuatorial", rol: "Vídeo", cat: "moda" },
    { id: "Dc6sm3aoAso", t: "Detrás de la escena", q: "Filofilm", rol: "Rodaje", cat: "cine" },
    { id: "Dc37PYcMLqt", t: "Oyo", q: "Famo 669", rol: "Vídeo", cat: "musica" },
    { id: "De_6r-fMu8Y", t: "Rátyíla la bö", q: "Nélida Karr", rol: "Vídeo", cat: "musica" },
    { id: "DUA4E8hDCTG", t: "Finca Sampaka", q: "Con VZBull y Okume Studio", rol: "Vídeo", cat: "moda" },
    { id: "DXR9WXdiMEy", t: "No más", q: "Videoclip oficial", rol: "Producción de vídeo", cat: "musica" },
    { id: "DewmKuas3vf", t: "Grabar en la calle", q: "Desiré Sajama", rol: "Vídeo", cat: "moda" },
    { id: "DdUO5UyxqBP", t: "Mutar para crear", q: "Desfile de Alfa Promis", rol: "Vídeo", cat: "moda" },
    { id: "DbAevpasAlF", t: "Jetour", q: "Con VZBull", rol: "Cámara", cat: "marcas" },
    { id: "Df2smZ-od9P", t: "Frente al mar", q: "Filofilm", rol: "Cámara y color", cat: "cine" },
    { id: "DTagzzyjKZT", t: "Ventage Supermercado", q: "Con VZBull", rol: "Cámara", cat: "marcas" },
    { id: "DSvfgoTAooc", t: "Manolito", q: "Ash Massoko", rol: "Producción de vídeo", cat: "musica" },
    { id: "DY4B7cTIt-4", t: "Bestie, el rodaje", q: "Reddy of Light", rol: "Dirección del videoclip", cat: "musica" },
    { id: "DfUncJCIneM", t: "Soñamos despiertos", q: "Filofilm", rol: "Cámara y color", cat: "cine" }
  ]
};

// Tarifas en FCFA: [nombre, precio]. Sin "tarifas", la web pone "Tarifa a consultar".
window.SERVICIOS = [
  { t: "Videoclips", pide: "un videoclip", d: "Dirección, producción y postproducción para que tu canción tenga una imagen a su altura.", img: "De_6r-fMu8Y.jpg",
    tarifas: [["Videoclip", 250000]] },
  { t: "Spots publicitarios", pide: "un spot", d: "Anuncios para negocios, hoteles, concesionarios y tiendas.", img: "DbAevpasAlF.jpg",
    tarifas: [["Básico", 90000], ["Medio", 170000], ["Premium", 350000]] },
  { t: "Reels", pide: "un reel", d: "Vídeos verticales para redes, de negocios y de modelos.", img: "DewmKuas3vf.jpg",
    tarifas: [["Negocios (1 reel)", 90000], ["Modelos", 90000], ["Pack de 3", 150000]] },
  { t: "Eventos", pide: "un vídeo de evento", d: "Festivales, conciertos y celebraciones, con un vídeo resumen listo para publicar.", img: "DdfnyhsoySq.jpg",
    tarifas: [["Eventos", 250000], ["Bodas tradicionales", 300000], ["Bodas cristianas", 200000], ["Bautizos y comuniones", 300000]] },
  { t: "Moda y certámenes", pide: "un vídeo de moda", d: "Desfiles, castings y galas, del ensayo a la noche de la corona.", img: "Dd37FdzMZQ5.jpg" },
  { t: "Edición y color", pide: "edición o color", d: "¿Ya lo tienes grabado? Monto tu material y le doy el color final.", img: "primerplano.jpg" }
];

// Tomas del comparador de color
window.TOMAS = [
  { id: "DZOAJejI4UN", n: "Estudio" },
  { id: "DZUs9vZot4a", n: "Primer plano" },
  { id: "DeEMbiZoIdK", n: "Noche" }
];
