# Portafolio — Cristhian Alberto Cruz López

**En vivo:** https://portafolio-cacl-v22.vercel.app

Portafolio personal de desarrollador de software. HTML, CSS y JavaScript sin
frameworks ni build: 500 KB en total, español e inglés, modo claro y oscuro,
y cero violaciones de WCAG 2.1 AA en ambos temas.

Incluye casos de estudio de cuatro proyectos, con el problema, las decisiones
técnicas y lo que haría diferente:

- [POS Miscelánea](proyectos/pos-miscelanea.html) — punto de venta sin conexión en
  Python, FastAPI y SQLite.
- [Ascenso](proyectos/ascenso.html) — app Android de entrenamiento con rangos,
  en React Native, TypeScript y SQLite
- [Dual App](proyectos/dual-app.html) — app Android de notas, agenda y actividades
  en React Native y Expo.
- [SkillShare](proyectos/skillshare.html) — sistema de escritorio en C# y .NET
  con modelo relacional en MySQL.

## Stack

Sin dependencias. Tipografías autoalojadas, imágenes optimizadas y traducción
por atributos `data-en` en lugar de un archivo de diccionario aparte.

## Estructura

```
.
├── index.html                  Página principal
├── favicon.svg
├── proyectos/
│   ├── pos-miscelanea.html     Caso de estudio 1
│   ├── ascenso.html            Caso de estudio 2
│   ├── dual-app.html           Caso de estudio 3
│   └── skillshare.html         Caso de estudio 4
├── assets/
│   ├── css/style.css           Todo el diseño (tokens al inicio)
│   ├── js/main.js              Tema, idioma, revelado al scroll
│   ├── fonts/                  Tipografías autoalojadas (.woff2)
│   └── img/
├── cv/Cristhian_Alberto_CV.pdf
├── robots.txt
└── sitemap.xml
```

## Cómo editarlo

### Cambiar colores

Todo el color vive en variables CSS al inicio de `assets/css/style.css`:

```css
:root {
  --paper:  #FCFBF9;   /* fondo */
  --ink:    #17150F;   /* texto principal */
  --accent: #A8432A;   /* único color de acento */
}
```

Cambia `--accent` y cambia el sitio entero. El bloque
`html[data-theme="dark"]` de abajo hace lo mismo para el modo oscuro.

Si cambias `--ink-3` o `--accent`, verifica el contraste en
[webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/):
el mínimo para texto pequeño es 4.5:1. La versión actual pasa WCAG 2.1 AA
en modo claro y oscuro, sin excepciones.

### Agregar un proyecto

Copia un bloque `<article class="project reveal">` completo en `index.html`,
cambia el número (`01`, `02`…), el título, la descripción, las etiquetas
y los enlaces. Si no hay repositorio público, borra el `<a>` de "Código"
en vez de dejarlo apuntando a nada.

### Agregar un caso de estudio

Duplica `proyectos/dual-app.html`, cambia el contenido y enlázalo desde
la tarjeta del proyecto. La estructura que funciona es:
problema → qué construí → decisiones técnicas → qué haría diferente → resultado.

### Traducciones

El español está escrito directamente en el HTML; el inglés vive en el atributo
`data-en` de cada elemento:

```html
<h2 data-en="Selected work">Trabajo seleccionado</h2>
```

Para textos que llevan etiquetas dentro (`<code>`, `<strong>`, `<em>`) se usa
`data-en-html`, que reemplaza el HTML completo del elemento.
Si agregas texto nuevo y olvidas el `data-en`, ese texto se queda en español
al cambiar de idioma: no rompe nada, solo no se traduce.

### Reemplazar el CV

Sustituye `cv/Cristhian_Alberto_CV.pdf` conservando el nombre exacto, en
minúsculas. Ojo con esto: en Windows da igual `.PDF` que `.pdf`, pero los
servidores corren Linux y ahí sí distinguen mayúsculas. Un archivo llamado
`.PDF` enlazado como `.pdf` da 404 solo en producción.

## Publicar

El sitio está en Vercel, conectado a este repositorio: cada cambio que llega a
`main` se publica solo.

Cualquier hosting estático sirve. Sube la carpeta completa; no hay comando
de build.

- **Vercel** — arrastra la carpeta en vercel.com/new, o conecta el repo.
- **Netlify** — arrastra la carpeta en app.netlify.com/drop.
- **GitHub Pages** — sube el contenido a un repo y actívalo en
  Settings → Pages → Deploy from a branch → `main` / `root`.

Antes de publicar, actualiza la URL en `sitemap.xml` y en `robots.txt`.

## Decisiones de diseño

- **Sin porcentajes en habilidades.** "C# 48%" le dice a quien contrata que no
  dominas la tecnología. El stack se agrupa por para qué sirve.
- **Tipografías autoalojadas.** Los `.woff2` pesan 105 KB en total y evitan
  depender de Google Fonts: carga más rápido y no expone las visitas a un tercero.
- **Sin formulario de contacto.** Un formulario necesita servidor o servicio
  externo y falla en silencio cuando se rompe. Un `mailto:` visible no se rompe.
- **El español manda.** Es el idioma por defecto; el inglés está a un clic
  para vacantes remotas.
