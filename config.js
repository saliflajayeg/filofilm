// Datos que se pueden cambiar sin tocar el resto de la web.
window.FILOFILM = {
  // Número con prefijo, sin espacios ni "+", por ejemplo "240222000000".
  // Vacío = la solicitud se envía por correo. Con número, WhatsApp pasa a ser el botón principal.
  whatsapp: "",
  correo: "acacioovonoakoma@gmail.com",
  instagram: "yosoybigbroh_filofilm",

  // cat: musica | moda | marcas | cine
  trabajos: [
    { id: "Dd37FdzMZQ5", t: "Regreso a casa", q: "Isabel, Miss Guinea Ecuatorial", rol: "Vídeo", cat: "moda" },
    { id: "Db-1BZZo0Bj", t: "Malabo desde el aire", q: "Filofilm", rol: "Dron y color", cat: "cine" },
    { id: "Dc6sm3aoAso", t: "Detrás de la escena", q: "Filofilm", rol: "Rodaje", cat: "cine" },
    { id: "Dc37PYcMLqt", t: "Oyo", q: "Famo 669", rol: "Vídeo", cat: "musica" },
    { id: "De_6r-fMu8Y", t: "Rátyíla la bö", q: "Nélida Karr", rol: "Vídeo", cat: "musica" },
    { id: "DUA4E8hDCTG", t: "Sesión en Finca Sampaka", q: "Con VZBull y Okume Studio", rol: "Vídeo", cat: "moda" },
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

window.SERVICIOS = [
  { t: "Videoclips", pide: "un videoclip", d: "Dirección, rodaje y edición para que tu canción tenga una imagen a su altura.", img: "De_6r-fMu8Y.jpg" },
  { t: "Fotografía", pide: "una sesión", d: "Retrato, moda y artistas, en estudio o en exteriores.", img: "DewmKuas3vf.jpg" },
  { t: "Marcas y publicidad", pide: "un vídeo de marca", d: "Anuncios y contenido para redes de negocios, hoteles, concesionarios y tiendas.", img: "DbAevpasAlF.jpg" },
  { t: "Moda y certámenes", pide: "cobertura de moda", d: "Desfiles, castings y galas, del ensayo a la noche de la corona.", img: "Dd37FdzMZQ5.jpg" },
  { t: "Eventos", pide: "cobertura de evento", d: "Festivales, conciertos y celebraciones, con un resumen listo para publicar.", img: "DdfnyhsoySq.jpg" },
  { t: "Dron e inmuebles", pide: "un vuelo", d: "Tomas aéreas de ciudad, obras y propiedades.", img: "Db-1BZZo0Bj.jpg" },
  { t: "Edición y color", pide: "edición o color", d: "¿Ya lo tienes grabado? Monto tu material y le doy el color final.", img: "color.jpg" }
];

// Tomas del comparador de color
window.TOMAS = [
  { id: "DZOAJejI4UN", n: "Estudio" },
  { id: "DZUs9vZot4a", n: "Retrato" },
  { id: "DeEMbiZoIdK", n: "Noche" }
];
