/* =============================================================
   LA MANADA W · Datos de la página
   Para actualizar la página edita SOLO este archivo.
   ============================================================= */
window.MANADA = {

  // WhatsApp Business con indicativo de Colombia (57), sin "+" ni espacios
  whatsapp: "573123333195",

  // Usuario de Instagram (sin @)
  instagram: "la_manadaw",

  /* ---------- ¿QUÉ JUEGA HOY? ----------
     Al tocar un número disponible se abre WhatsApp con el mensaje listo. */
  hoy: {
    loteria: "Lotería de Medellín",
    fecha: "2026-12-04",          // AAAA-MM-DD
    hora: "22:30",                // formato 24 h, hora de Colombia
    valor: 10000,                 // valor del número, en pesos
    cifras: 2,                    // 2 = del 00 al 99  ·  3 = del 000 al 999

    // Números que ya están apartados (se ven apagados y no se pueden tocar)
    ocupados: [3, 7, 12, 18, 21, 25, 33, 40, 47, 52, 58, 64, 69, 71, 77, 80, 88, 93, 99],

    premios: [
      { titulo: "Premio mayor",   valor: "$ 500.000", detalle: "Dos últimas cifras del premio mayor" },
      { titulo: "Segundo premio", valor: "$ 100.000", detalle: "Dos primeras cifras del premio mayor" },
      { titulo: "Tercer premio",  valor: "$ 50.000",  detalle: "Número invertido" }
    ]
  },

  /* ---------- RESULTADOS Y GANADORES ----------
     El más reciente primero. "comprobante" es opcional: una imagen dentro de la carpeta img/.
     Antes de subir una captura, tapa el celular o la cuenta del ganador. */
  resultados: [
    {
      fecha: "2026-09-17", loteria: "Lotería de Bogotá", resultado: "0181",
      comprobante: "img/ganadores-bogota.jpg",
      ganadores: [
        { numero: "81", nombre: "Isael N.",    ciudad: "Bogotá",   premio: 800000 },
        { numero: "01", nombre: "Germán R.",   ciudad: "Bogotá",   premio: 100000 },
        { numero: "18", nombre: "Yulibeth B.", ciudad: "Montería", premio: 100000 }
      ]
    },
    {
      fecha: "2026-08-09", loteria: "La Dominguera",
      comprobante: "img/ganadores-dominguera.jpg",
      ganadores: [
        { numero: "65 · 06", nombre: "Yoselin C.", premio: 600000 },
        { numero: "10",      nombre: "Elsa M.",    premio: 100000 }
      ]
    },
    {
      fecha: "2026-03-13", loteria: "", resultado: "4374",
      comprobante: "img/ganadores-4374.jpg",
      ganadores: [
        { numero: "74", nombre: "Yeison F.",  ciudad: "Cali",     premio: 400000 },
        { numero: "43", nombre: "Erika M.",   ciudad: "Montería", premio: 100000 },
        { numero: "37", nombre: "Yoselin C.", ciudad: "Cereté",   premio: 100000 }
      ]
    },
    {
      fecha: "2025-10-03", loteria: "Lotería de Risaralda", resultado: "7714",
      comprobante: "img/ganadores-risaralda.jpg",
      ganadores: [
        { numero: "14", nombre: "Ana",      premio: 350000 },
        { numero: "77", nombre: "Isa M.",   premio: 100000 },
        { numero: "71", nombre: "Dairo R.", premio: 50000 }
      ]
    }
  ]
};
