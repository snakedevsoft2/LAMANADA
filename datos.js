/* =============================================================
   LA MANADA W · Datos de la página
   Para actualizar la página edita SOLO este archivo.
   ============================================================= */
window.MANADA = {

  // Tu número de WhatsApp con indicativo, sin "+" ni espacios.  Ej: "573001234567"
  whatsapp: "573000000000",

  // Instagram (opcional). Ej: "lamanadaw". Déjalo "" para no mostrarlo.
  instagram: "",

  /* ---------- ¿QUÉ JUEGA HOY? ---------- */
  hoy: {
    loteria: "Lotería de Medellín",
    fecha: "2026-11-27",          // AAAA-MM-DD
    hora: "22:30",                // formato 24 h, hora de Colombia
    valor: 10000,                 // valor del número, en pesos
    cifras: 2,                    // 2 = del 00 al 99  ·  3 = del 000 al 999

    // Números que ya están apartados (se ven apagados y no se pueden elegir)
    ocupados: [3, 7, 12, 18, 21, 25, 33, 40, 47, 52, 58, 64, 69, 71, 77, 80, 88, 93, 99],

    premios: [
      { titulo: "Premio mayor",   valor: "$ 500.000", detalle: "Dos últimas cifras del premio mayor" },
      { titulo: "Segundo premio", valor: "$ 100.000", detalle: "Dos primeras cifras del premio mayor" },
      { titulo: "Tercer premio",  valor: "$ 50.000",  detalle: "Número invertido" }
    ]
  },

  /* ---------- RESULTADOS Y GANADORES ----------
     El más reciente primero.
     IMPORTANTE: estos tres son de EJEMPLO. Reemplázalos por resultados reales
     y borra  ejemplo: true  (mientras lo tengan, la página les pone la etiqueta "Ejemplo"). */
  resultados: [
    { fecha: "2026-11-20", loteria: "Lotería de Medellín", numero: "47", premio: "$ 500.000", ganador: "María P.",  ejemplo: true },
    { fecha: "2026-11-13", loteria: "Lotería de Medellín", numero: "08", premio: "$ 500.000", ganador: "Carlos R.", ejemplo: true },
    { fecha: "2026-11-06", loteria: "Lotería de Medellín", numero: "63", premio: "$ 500.000", ganador: "Andrea G.", ejemplo: true }
  ]
};
