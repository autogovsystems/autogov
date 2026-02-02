/**
 * CATÁLOGO DE OBRAS - FEBRERO 2026
 *
 * Para agregar una nueva obra, copia el bloque de ejemplo
 * y modifica los valores. Las imágenes pueden ser:
 * - URLs de tu hosting (ej: "https://tudominio.com/obras/nombre.jpg")
 * - URLs de servicios como Imgur, Cloudinary, etc.
 * - Rutas locales relativas (ej: "obras/nombre.jpg")
 *
 * NOTA: Los archivos TIF deben convertirse a JPG/PNG para la web.
 * Puedes usar herramientas como Squoosh.app o tu editor de imágenes.
 */

const GALLERY_CONFIG = {
    // Información de la galería
    titulo: "Galería de Arte",
    coleccion: "Febrero 2026",
    diasRestantes: 15,  // Días hasta que termine la subasta del mes

    // Moneda para las subastas
    moneda: "$",

    // Costos base (mínimos de subasta)
    costoImpresionBase: 50,      // Costo base de impresión
    costoEnvioBase: 25,          // Costo base de envío
    margenColeccionista: 0.6,    // El mínimo de coleccionista es 60% del exclusivo
};

const OBRAS = [
    // === EJEMPLO DE OBRA ===
    {
        id: 1,
        titulo: "Atardecer en la Costa",
        descripcion: "Una exploración de los tonos cálidos del atardecer reflejados en el mar. Esta obra captura ese momento efímero donde el cielo y el agua se funden en una sinfonía de colores.",
        imagen: "https://picsum.photos/seed/art1/800/1000",  // Reemplaza con tu URL
        tecnica: "Óleo digital",
        dimensiones: "60 x 80 cm",
        year: "2026",

        // Costos de impresión y envío (determinan el mínimo)
        costoImpresion: 75,
        costoEnvio: 30,

        // Pujas actuales (se actualizan automáticamente)
        pujaExclusiva: 0,
        pujaColeccionista: 0,

        // Edición limitada para coleccionistas
        edicionTotal: 10,
        edicionVendidas: 0,

        // Comentarios
        comentarios: []
    },

    {
        id: 2,
        titulo: "Fragmentos Urbanos",
        descripcion: "La ciudad como un organismo vivo, donde cada edificio cuenta una historia. Líneas que se cruzan, ventanas que guardan secretos, y la luz que transforma el concreto en poesía.",
        imagen: "https://picsum.photos/seed/art2/800/1000",
        tecnica: "Mixta digital",
        dimensiones: "70 x 100 cm",
        year: "2026",
        costoImpresion: 90,
        costoEnvio: 35,
        pujaExclusiva: 150,  // Ya tiene una puja
        pujaColeccionista: 0,
        edicionTotal: 10,
        edicionVendidas: 0,
        comentarios: [
            {
                autor: "María García",
                fecha: "2026-01-28",
                texto: "Me encanta la composición y el uso del espacio negativo."
            }
        ]
    },

    {
        id: 3,
        titulo: "Naturaleza Interior",
        descripcion: "¿Qué sucede cuando la naturaleza invade nuestros espacios internos? Esta obra explora la conexión entre el mundo vegetal y nuestra psique.",
        imagen: "https://picsum.photos/seed/art3/800/1000",
        tecnica: "Acuarela digital",
        dimensiones: "50 x 70 cm",
        year: "2025",
        costoImpresion: 60,
        costoEnvio: 25,
        pujaExclusiva: 0,
        pujaColeccionista: 50,
        edicionTotal: 10,
        edicionVendidas: 2,
        comentarios: []
    },

    {
        id: 4,
        titulo: "Geometría del Silencio",
        descripcion: "Formas puras que dialogan en el vacío. Un estudio sobre la relación entre figura y fondo, presencia y ausencia.",
        imagen: "https://picsum.photos/seed/art4/800/1000",
        tecnica: "Vector art",
        dimensiones: "60 x 60 cm",
        year: "2026",
        costoImpresion: 55,
        costoEnvio: 25,
        pujaExclusiva: 200,
        pujaColeccionista: 80,
        edicionTotal: 10,
        edicionVendidas: 1,
        comentarios: [
            {
                autor: "Carlos Ruiz",
                fecha: "2026-01-25",
                texto: "La simplicidad de esta obra es engañosa. Cada vez que la miro descubro algo nuevo."
            },
            {
                autor: "Ana Martínez",
                fecha: "2026-01-27",
                texto: "Perfecta para mi sala de meditación."
            }
        ]
    },

    {
        id: 5,
        titulo: "Memorias Líquidas",
        descripcion: "Los recuerdos fluyen como agua, cambiando de forma pero manteniendo su esencia. Una reflexión visual sobre la memoria y el tiempo.",
        imagen: "https://picsum.photos/seed/art5/800/1000",
        tecnica: "Acrílico digital",
        dimensiones: "80 x 100 cm",
        year: "2026",
        costoImpresion: 100,
        costoEnvio: 40,
        pujaExclusiva: 0,
        pujaColeccionista: 0,
        edicionTotal: 10,
        edicionVendidas: 0,
        comentarios: []
    },

    {
        id: 6,
        titulo: "El Jardín Secreto",
        descripcion: "Un rincón escondido donde la luz se filtra entre las hojas. Este espacio imaginario invita a la contemplación y el descanso.",
        imagen: "https://picsum.photos/seed/art6/800/1000",
        tecnica: "Óleo digital",
        dimensiones: "90 x 120 cm",
        year: "2026",
        costoImpresion: 120,
        costoEnvio: 45,
        pujaExclusiva: 0,
        pujaColeccionista: 0,
        edicionTotal: 10,
        edicionVendidas: 0,
        comentarios: []
    },

    // Agrega más obras aquí siguiendo el mismo formato...
    // {
    //     id: 7,
    //     titulo: "Título de tu obra",
    //     descripcion: "Descripción...",
    //     imagen: "URL de la imagen",
    //     tecnica: "Técnica usada",
    //     dimensiones: "XX x XX cm",
    //     year: "2026",
    //     costoImpresion: 50,
    //     costoEnvio: 25,
    //     pujaExclusiva: 0,
    //     pujaColeccionista: 0,
    //     edicionTotal: 10,
    //     edicionVendidas: 0,
    //     comentarios: []
    // },
];

// No modificar esta línea - exporta los datos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GALLERY_CONFIG, OBRAS };
}
