# RecDiary

**Un diario con forma de cuento.** Una página web estática, sin frameworks ni build, donde cada recuerdo es un capítulo ilustrado de un libro que se abre, gira sus páginas en 3D y cobra vida con luz, papel y tinta.

![Hecho con HTML, CSS y JavaScript](https://img.shields.io/badge/HTML-CSS-JS-f2d792?style=flat-square) ![Sin dependencias](https://img.shields.io/badge/dependencias-0-b5523b?style=flat-square)

## ✨ Qué incluye

- **Libro 3D con portada de cuero** que se abre en horizontal (escritorio) o en página única (móvil).
- **Giro de página real**: una hoja gira sobre el lomo con caras de papel, sombras y ritmo cuidado.
- **5 capítulos ilustrados** con SVG originales y animados (bosque, faro, biblioteca, farolillos y mar nocturno).
- **Narración de cuento**: portadilla con ilustración enmarcada, cita, metadatos del recuerdo (fecha, lugar, ánimo, cielo), letra capital y texto que aparece como tinta fresca.
- **Escribe tus propias páginas**: título, fecha, lugar, ánimo, cielo y tu historia. Se guardan en tu navegador (`localStorage`) y se añaden como un capítulo nuevo con ilustración de pluma y tintero.
- **Índice lateral** con todos los capítulos y salto directo a cualquiera.
- **Modo día / noche** con cielo, sol, luna, estrellas y luciérnagas animadas.
- **Sonido opcional** de página y campanilla sintetizado con Web Audio (sin archivos de audio).
- **Atajos**: `←` / `→` para pasar páginas, `Inicio` / `Fin` para ir al primer o último capítulo, `Esc` para cerrar el índice o el cuadro de escritura.
- **Accesible y responsive**: foco visible, etiquetas ARIA, `prefers-reduced-motion`, gestos táctiles y diseño adaptado a móvil.

## 📂 Estructura

```text
RecWork/
├── index.html              # Estructura de la página
├── assets/
│   └── favicon.svg         # Icono del diario
├── css/
│   ├── base.css            # Variables, reset, tipografía, barra superior y botones
│   ├── scene.css           # Cielo animado, sol/luna, nubes, colinas y luciérnagas
│   ├── book.css            # Libro 3D, portada, páginas, giro y navegación
│   ├── art.css             # Animaciones de las ilustraciones SVG
│   └── components.css      # Índice, diálogo de escritura, avisos y responsive
└── js/
    ├── entries.js          # Capítulos, estados de ánimo, cielos y formato de fechas
    ├── illustrations.js    # Ilustraciones SVG de cada capítulo
    ├── store.js            # Persistencia local (páginas propias, tema y sonido)
    ├── effects.js          # Escenario vivo y sonidos con Web Audio
    ├── book.js             # Motor del libro y giro de página 3D
    └── app.js              # Inicialización, índice, formulario y atajos
```

## 🚀 Uso local

No necesita instalación. Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático:

```bash
# Opción 1: Python
python -m http.server 5173

# Opción 2: Node
npx serve .
```

Después entra en `http://localhost:5173`.

## ☁️ Publicación

El proyecto es 100 % estático, así que Vercel lo publica tal cual: cada `push` a la rama `main` de GitHub genera un despliegue automático en `https://<proyecto>.vercel.app`.

Hecho con tinta, magia y un poco de código · **RecDiary**
