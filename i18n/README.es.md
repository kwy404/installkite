<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/kwy404/installkite@main/assets/mascot-dark.svg">
    <img src="https://cdn.jsdelivr.net/gh/kwy404/installkite@main/assets/mascot.svg" width="150" alt="Skye, la mascota de installkite: una cometa azul con borde de correo aéreo que lleva sobres en la cola">
  </picture>
</p>

<h1 align="center">installkite</h1>

<p align="center">Haz que un sitio web se pueda instalar y funcione sin conexión con un solo comando.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/installkite"><img src="https://img.shields.io/npm/v/installkite?color=2b8ff0&label=npm" alt="versión en npm"></a>
  <a href="https://github.com/kwy404/installkite/actions/workflows/ci.yml"><img src="https://github.com/kwy404/installkite/actions/workflows/ci.yml/badge.svg" alt="estado del CI"></a>
  <a href="https://github.com/kwy404/installkite/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/installkite?color=2b8ff0" alt="licencia MIT"></a>
</p>

<p align="center">
  <a href="https://kwy404.github.io/installkite/es/">Sitio web</a> &middot;
  <a href="https://kwy404.github.io/installkite/app/">Revisar un sitio</a> &middot;
  <a href="https://kwy404.github.io/installkite/generator.html">Generador de iconos</a> &middot;
  <a href="https://kwy404.github.io/installkite/docs.html">Documentación</a>
</p>

<p align="center">
  <a href="https://github.com/kwy404/installkite/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/installkite/blob/main/i18n/README.pt.md">Português</a> &middot;
  Español &middot;
  <a href="https://github.com/kwy404/installkite/blob/main/i18n/README.ja.md">日本語</a>
</p>

Ejecuta `npx installkite init` en la carpeta de tu sitio. Escribe el web app manifest, todos los tamaños de icono a partir de un PNG o SVG, un service worker con una página sin conexión y las etiquetas del head de tu HTML. Así los navegadores pueden instalar el sitio en un móvil o un ordenador, con icono y ventana propios, y abrirlo sin red. Quien solo navega sigue viendo el mismo sitio.

## Inicio rápido

```bash
npx installkite init --dry-run   # mira un diff de cada cambio antes
npx installkite init             # responde unas preguntas, o usa --yes
npx installkite doctor           # comprueba lo que piden los navegadores
```

Publica con HTTPS. Después de cada build del sitio, actualiza la lista de archivos en caché:

```bash
npx installkite build
```

Funciona con carpetas de HTML simple y con sitios en Vite, Next.js (export estático), Astro, WordPress y Laravel. Las [recetas](https://kwy404.github.io/installkite/docs.html#recipes) cubren cada caso.

## Qué recibes

| Archivo | Qué es |
| --- | --- |
| `manifest.webmanifest` | Nombre, colores, URL de inicio, modo de visualización, iconos y accesos directos |
| `icons/`, `apple-touch-icon.png`, `favicon.ico` | Diez tamaños, iconos maskable con margen de zona segura, el icono del iPhone y los favicons |
| `sw.js` | Un service worker que guarda tus páginas en caché con hashes de contenido |
| `offline.html` | Una página con tus colores para cuando no hay red |
| `installkite.js` | Un script de 4.4 kB: botón de instalar, pasos de instalación en iPhone, aviso de actualización y distintivo sin conexión |
| `installkite.config.json` | Lo que decidió init, para que las próximas ejecuciones no pregunten nada |

Las etiquetas del head van entre `<!-- installkite:start -->` y `<!-- installkite:end -->` en cada página. Volver a ejecutar init actualiza ese bloque en su sitio y conserva las etiquetas que ya tenías.

## Comandos

```text
npx installkite init        escribe todo y añade las etiquetas del head
npx installkite build       actualiza la lista de caché tras el build (--check para CI)
npx installkite doctor      revisa los archivos en disco
npx installkite doctor <url> revisa un sitio publicado, por ejemplo example.com
npx installkite icons <img> solo los iconos
npx installkite remove      quita las etiquetas de installkite del HTML
```

Todas las opciones están en la [documentación de la CLI](https://kwy404.github.io/installkite/docs.html#init) (en inglés).

## Tu propio botón de instalar

```html
<script src="/installkite.js" data-sw="/sw.js" data-install="auto" defer></script>
<button data-installkite-install hidden>Instalar la app</button>
```

El botón se queda oculto hasta que el navegador puede instalar el sitio. En iPhone y iPad muestra los pasos de Añadir a pantalla de inicio. Para más control:

```js
installkite.on('installable', () => mostrarMiBoton());
const resultado = await installkite.install(); // 'accepted', 'dismissed', 'instructions' o 'unavailable'
installkite.on('update', ({ apply }) => mostrarAviso('Nueva versión', apply));
```

Consulta la [API del runtime](https://kwy404.github.io/installkite/docs.html#runtime-api) y la [API de Node](https://kwy404.github.io/installkite/docs.html#node-api).

## Límites

- Los logos SVG los dibuja un pequeño renderizador incluido. El texto, las máscaras, los filtros y los patrones se omiten con un aviso, así que convierte el texto en contornos antes.
- La CLI lee PNG y SVG. El generador en línea también lee JPEG y WebP.
- iPhone y iPad no tienen aviso de instalación, y Firefox de escritorio no instala sitios. La página sin conexión sigue funcionando allí.

## Sitio web

El [sitio web](https://kwy404.github.io/installkite/es/) muestra el antes y el después, cada archivo que escribe init y el sitio funcionando sin conexión. Tiene el [revisor de sitios](https://kwy404.github.io/installkite/app/), el [generador de manifest e iconos](https://kwy404.github.io/installkite/generator.html), la [documentación](https://kwy404.github.io/installkite/docs.html) y guías. La página de inicio está en inglés, portugués, español y japonés; la documentación y las guías están en inglés. El sitio se instala con el propio installkite, así que también abre sin conexión.

## Guías (en inglés)

- [What makes a website installable](https://kwy404.github.io/installkite/make-website-installable.html)
- [Installing a website on iPhone and iPad](https://kwy404.github.io/installkite/add-to-home-screen-ios.html)
- [An offline page with a service worker](https://kwy404.github.io/installkite/service-worker-offline-page.html)
- [App icon sizes and maskable icons](https://kwy404.github.io/installkite/pwa-icon-sizes.html)

## Más de kwy404

[Monsoon](https://kwy404.github.io/monsoon/), [Voodoo.js](https://kwy404.github.io/Voodoo.js/), [breakhound](https://kwy404.github.io/breakhound/), [vueleap](https://kwy404.github.io/vueleap/), [graphemely](https://kwy404.github.io/graphemely/), [numberparrot](https://kwy404.github.io/numberparrot/), [edgegoat](https://kwy404.github.io/edgegoat/), [cookieowl](https://kwy404.github.io/cookieowl/), [a11ymedic](https://kwy404.github.io/a11ymedic/), [fontsketch](https://kwy404.github.io/fontsketch/) y [kastor](https://kwy404.github.io/kastor/).

## Autor

Hecho por **Alexandre Kohler** ([GitHub](https://github.com/kwy404), [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)). El sitio está hecho con [Monsoon](https://kwy404.github.io/monsoon/), sus partes interactivas con [Voodoo.js](https://kwy404.github.io/Voodoo.js/) y sus iconos vienen de [glyphfox](https://github.com/kwy404/glyphfox).

## Licencia

[MIT](https://github.com/kwy404/installkite/blob/main/LICENSE)
