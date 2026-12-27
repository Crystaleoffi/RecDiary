/* ==========================================================================
   RecDiary · entries.js
   Datos de los capítulos del diario, estados de ánimo, cielos y utilidades
   para dar formato a fechas y números romanos.
   ========================================================================== */

(function () {
  "use strict";

  const RD = (window.RecDiary = window.RecDiary || {});

  RD.MOODS = {
    asombro: { label: "Asombro", symbol: "✦" },
    alegria: { label: "Alegría", symbol: "❀" },
    nostalgia: { label: "Nostalgia", symbol: "☾" },
    calma: { label: "Calma", symbol: "❋" },
    misterio: { label: "Misterio", symbol: "✧" },
    valentia: { label: "Valentía", symbol: "⚔" }
  };

  RD.WEATHERS = {
    sol: { label: "Sol entre las hojas", symbol: "☀" },
    nubes: { label: "Nubes viajeras", symbol: "☁" },
    viento: { label: "Viento del este", symbol: "≋" },
    lluvia: { label: "Lluvia de luz", symbol: "☂" },
    niebla: { label: "Niebla espesa", symbol: "≋" },
    noche: { label: "Noche estrellada", symbol: "✦" }
  };

  RD.ART_LABELS = {
    bosque: "Ilustración de un bosque al amanecer",
    viento: "Ilustración de una carta de papel volando junto al mar",
    biblioteca: "Ilustración de una biblioteca antigua con un libro flotante",
    farolillos: "Ilustración de farolillos de luz sobre un pueblo al anochecer",
    estrellas: "Ilustración de una noche de estrellas fugaces sobre el mar",
    tinta: "Ilustración de una pluma y un tintero"
  };

  const DATE_FORMAT = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  RD.formatDate = function (isoDate) {
    const date = new Date(isoDate + "T12:00:00");
    if (Number.isNaN(date.getTime())) return isoDate;
    return DATE_FORMAT.format(date);
  };

  RD.toRoman = function (number) {
    const table = [
      [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
      [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
      [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
    ];
    let remaining = Math.max(1, Math.floor(number));
    let result = "";
    for (const [value, numeral] of table) {
      while (remaining >= value) {
        result += numeral;
        remaining -= value;
      }
    }
    return result;
  };

  RD.getMood = function (key) {
    return RD.MOODS[key] || RD.MOODS.asombro;
  };

  RD.getWeather = function (key) {
    return RD.WEATHERS[key] || RD.WEATHERS.noche;
  };

  RD.entries = [
    {
      id: "bosque-que-habla",
      title: "El día en que el bosque me habló",
      date: "2026-03-12",
      place: "Bosque de los Susurros",
      mood: "asombro",
      weather: "sol",
      art: "bosque",
      accent: "#b5523b",
      quote: "Hay preguntas que solo responden los árboles cuando nadie más escucha.",
      body: [
        "Aquella mañana salí antes de que el sol terminara de desperezarse, con una libreta vieja en el bolsillo y la promesa de no volver sin una historia que contar.",
        "El sendero se abrió entre helechos como si alguien me esperara. A cada paso, las hojas crujían con una voz diminuta, y el viento deletreaba mi nombre.",
        "Junto al roble más antiguo encontré una luz suspendida en el aire. No era un insecto ni una estrella: era un recuerdo que aún no había ocurrido. Al tocarlo, el bosque entero guardó silencio.",
        "Volví a casa con tierra en los zapatos y una certeza nueva en el pecho: los lugares también escriben su diario, y aquel día me invitaron a ser su página."
      ]
    },
    {
      id: "carta-con-viento",
      title: "La carta que llegó con el viento",
      date: "2026-04-21",
      place: "Colina del Faro",
      mood: "nostalgia",
      weather: "viento",
      art: "viento",
      accent: "#3f6f8a",
      quote: "Algunas cartas no buscan ser leídas: buscan ser recordadas.",
      body: [
        "Subí a la colina con el faro apagado y el cielo cosido de nubes. El viento soplaba tan fuerte que parecía llevar prisa por entregar algo.",
        "Entonces la vi: una carta doblada en forma de barco, dando vueltas sobre la hierba. No tenía remitente, ni sello, ni fecha. Solo mi nombre escrito con una letra que yo conocía de otra vida.",
        "Decía así: «Si estás leyendo esto, es que todavía te acuerdas de mirar hacia arriba». Al levantar la vista, el faro se encendió solo, como si llevara años esperando esa señal.",
        "Guardé la carta entre estas páginas. Desde entonces, cada vez que el viento golpea mi ventana, compruebo si trae otro barco de papel."
      ]
    },
    {
      id: "biblioteca-dormida",
      title: "El secreto de la biblioteca dormida",
      date: "2026-05-09",
      place: "Biblioteca Vieja",
      mood: "misterio",
      weather: "niebla",
      art: "biblioteca",
      accent: "#7a4a8a",
      quote: "Los libros duermen, pero sueñan con quien se atreve a abrirlos.",
      body: [
        "La biblioteca vieja huele a tiempo detenido. Esa tarde la puerta estaba entornada y dentro nadie parecía respirar, salvo las páginas.",
        "En la sala prohibida encontré un estante que no figuraba en ningún catálogo. Sus libros tenían los lomos al revés, como si escondieran la cara. Abrí el más delgado y sus letras se colocaron solas formando un mapa.",
        "El mapa llevaba a un pasillo que yo había recorrido mil veces, pero que ahora terminaba en una puerta dorada. Detrás se oía una caja de música y una voz que leía mi nombre en voz baja.",
        "No me atreví a cruzar. Todavía no. Pero antes de irme tomé prestada una frase: «El que vuelve siempre encuentra abierta la página donde se quedó»."
      ]
    },
    {
      id: "lluvia-de-farolillos",
      title: "Bajo la lluvia de farolillos",
      date: "2026-06-18",
      place: "Pueblo de Papel",
      mood: "alegria",
      weather: "lluvia",
      art: "farolillos",
      accent: "#c06a2e",
      quote: "Hay noches que no se recuerdan: se coleccionan.",
      body: [
        "El pueblo entero se había puesto de acuerdo para celebrar algo que nadie sabía nombrar. Las calles olían a pan caliente y a lluvia recién caída.",
        "Al caer la tarde, cientos de farolillos subieron desde los tejados. Cada uno llevaba escrito un deseo, y el mío decía simplemente: «Que esto no se acabe pronto».",
        "Bailé con desconocidos bajo una lluvia que no mojaba. Un anciano me regaló una estrella de papel y me dijo que las mejores cosas del mundo empiezan con un «érase una vez».",
        "Cuando volví a mirar el cielo, los farolillos ya eran constelaciones. Guardé la estrella en la portada de este diario, para que nunca se apagara."
      ]
    },
    {
      id: "estrellas-fugaces",
      title: "La noche de las estrellas fugaces",
      date: "2026-08-02",
      place: "Miramar",
      mood: "calma",
      weather: "noche",
      art: "estrellas",
      accent: "#3f5e9c",
      quote: "Pedí un deseo tan grande que necesité dos estrellas.",
      body: [
        "Extendí una manta sobre la arena y esperé. El mar respiraba despacio, y cada ola parecía contar hasta tres antes de romper.",
        "La primera estrella fugaz cruzó el cielo en silencio. La segunda dejó una cola dorada tan larga que iluminó la orilla. Pedí un deseo, y luego otro, por si las estrellas escuchaban mejor en pareja.",
        "En la orilla encontré conchas que brillaban como si guardaran luz. Una tenía grabada una brújula diminuta, y su aguja señalaba siempre hacia el norte de mis recuerdos.",
        "Volví a casa cuando el cielo ya clareaba. En esta página queda constancia de que, por una noche, el universo entero se tomó la molestia de escribir para mí."
      ]
    }
  ];

  RD.BUILTIN_COUNT = RD.entries.length;
})();
