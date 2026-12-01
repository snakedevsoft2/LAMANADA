/* =============================================================
   LA MANADA W · Datos de la página
   Aquí se edita la información de los sorteos y los resultados.
   Los números apartados (tachados) NO van aquí: se marcan en panel.html
   (o a mano en numeros.js).
   ============================================================= */
window.MANADA = {

  // WhatsApp Business con indicativo de Colombia (57), sin "+" ni espacios
  whatsapp: "573123333195",

  // Usuario de Instagram (sin @)
  instagram: "la_manadaw",

  // Enlace del grupo / comunidad de WhatsApp (botón «Únete a La Manada W» y pie de página)
  grupo: "https://chat.whatsapp.com/IyM7jWbc9SIJRteQyZae2r",

  /* ---------- SORTEOS ACTIVOS ----------
     Cada sorteo tiene su propia tabla de números. El primero es el que se ve al entrar.
     Para agregar otro, copia un bloque { ... } completo y cámbiale el "id" y los datos.

     id        palabra corta, sin espacios ni tildes. Arma el enlace para compartir:
               tupagina/#navidad
     valor     valor del número, en pesos
     cifras    2 = del 00 al 99  ·  3 = del 000 al 999
     afiche    (opcional) imagen dentro de img/
     destacado (opcional) true = se anuncia en la portada
     juegos    cada fecha en que juega: lotería, fecha AAAA-MM-DD, hora 24 h (Colombia) y premios.
               "total" (opcional) es la cifra grande que se muestra arriba de los premios. */
  sorteos: [
    {
      id: "navidad",
      nombre: "Gran Sorteo Navideño",
      etiqueta: "Edición 2026",
      valor: 150000,
      cifras: 2,
      afiche: "img/afiche-navidad.jpg",
      destacado: true,
      juegos: [
        {
          titulo: "Segundo anticipado",
          loteria: "Lotería de Medellín",
          fecha: "2026-12-04", hora: "22:30",
          premios: [
            { detalle: "Con las 2 últimas cifras", valor: 500000 }
          ]
        },
        {
          titulo: "Premio mayor",
          loteria: "Lotería de Bogotá",
          fecha: "2026-12-17", hora: "22:30",
          total: 8000000,
          premios: [
            { detalle: "Con las 2 últimas cifras",   valor: 6000000 },
            { detalle: "Con las 2 primeras cifras",  valor: 1000000 },
            { detalle: "Con las 2 cifras del medio", valor: 1000000 }
          ]
        }
      ],
      condiciones: [
        "Para el segundo anticipado, el número debe tener mínimo $ 100.000 cancelados.",
        "Si el número no se ha pagado, no participa."
      ]
    },
    {
      id: "bendecidos",
      nombre: "Nuestros Bendecidos",
      etiqueta: "Especial de Navidad",
      valor: 7000,
      cifras: 2,
      juegos: [
        {
          loteria: "",                 // escribe aquí la lotería, ej. "Lotería de Medellín"
          fecha: "", hora: "22:30",    // y la fecha, ej. "2026-12-04"
          premios: [
            { detalle: "Con las 2 últimas cifras",   valor: 350000 },
            { detalle: "Con las 2 primeras cifras",  valor: 100000 },
            { detalle: "Con las 2 cifras del medio", valor: 50000 }
          ]
        }
      ]
    }
  ],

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
