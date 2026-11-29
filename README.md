<img src="icon.png" alt="CineCalidad" width="112" align="right">

# CineCalidad para Kino

*[English below](#english)*

Plugin de [Kino](https://github.com/kinotvapp/kino-light) para ver **películas y series** en español latino de
[CineCalidad](https://www.cinecalidad.am/).

> Plugin no oficial. El catálogo y los videos pertenecen al sitio y a los servidores donde están alojados; este plugin solo
> los lista y abre dentro de Kino.

## Instalar

En Kino: **Ajustes ▸ Plugins ▸ Agregar**, y pega:

```
xuper-plugin/kino-plugin-cinecalidad
```

No aparece en la búsqueda de plugins de Kino: se instala con esa dirección.

Kino pide tres permisos en rojo: *abrir páginas web ocultas para encontrar el video*, *reproducir video desde cualquier
servidor que indique* y *conectarse a cualquier servidor público* (solo https, nunca tu red local). Hacen falta para
Videoapp, que arma su video con JavaScript, y para los servidores que cambian de dominio.

Funciona mejor con el plugin **Resolver** (`xuper-plugin/kino-plugin-kino-resolver`), que Kino recomienda al instalar:
abre Vimeos directo, sin página oculta.

## Qué trae

- **Inicio de Kino**: recién agregadas y series.
- **Una sección propia** («CineCalidad») con la pestaña *Inicio* (recién agregadas, películas, series y estrenos del año)
  y **filtros por año**: cuatro pestañas de ocho años cada una (2026–2019, 2018–2011, 2010–2003, 2002–1995), una fila por
  año con su lista completa por páginas.
- **Categorías**: todas las películas, todas las series y 19 géneros del sitio.
- **Búsqueda**, **ficha** de película con sinopsis, géneros, nota y su id de TMDB, y **temporadas y episodios** con imagen.

## Servidores

| Servidor | Cómo se abre |
| --- | --- |
| Vimeos | el Resolver lo lee y devuelve el HLS directo; sin Resolver, la página oculta de Kino |
| Videoapp | la página oculta de Kino (`kino.browser.capture`) |

Kino abre el primero que funcione y deja los demás en el menú **Servidor**.

## Cómo está hecho

El código está en `src/`, un módulo por responsabilidad; `npm run build` lo junta con esbuild en el único `plugin.js`
que Kino carga (y que va firmado).

```
src/
  plugin.js     las funciones que Kino llama (solo reexporta)
  catalog.js    Inicio, sección con pestañas por año, categorías, listas, búsqueda, ficha y episodios
  play.js       resolve: servidores de la página → Resolver → página oculta
  parse.js      lectores del HTML del sitio (sin red)
  site.js       la dirección del sitio, las peticiones y las refs de cada título
  settings.js   la línea de estado de Ajustes
  i18n.js       todos los textos, en español e inglés
test/           pruebas sin red (y que plugin.js esté al día con src/)
sdk/            el kit de Kino: validador y ejecutor local
```

```
npm install
npm test            # pruebas sin red
npm run validate    # compila plugin.js y valida el manifiesto con el kit
node sdk/run.mjs . section y2010
node sdk/run.mjs --provider ../kino-plugin-kino-resolver . resolve m:batman-ninja
```

Licencia Apache-2.0 (ver `LICENSE` y `NOTICE`).

---

<a name="english"></a>
# CineCalidad for Kino

A [Kino](https://github.com/kinotvapp/kino-light) plugin for Latin American Spanish **movies and series** from
[CineCalidad](https://www.cinecalidad.am/). Unofficial: the catalog and the videos belong to the site and their hosts;
this plugin only lists and opens them inside Kino.

**Install:** in Kino, **Settings ▸ Plugins ▸ Add**, and paste `xuper-plugin/kino-plugin-cinecalidad` (it is not listed in
Kino's plugin search). Kino asks for three permissions shown in red: hidden web pages to find the video, video from any
server, and any public server (https only, never your home network). Install the recommended **Resolver** plugin too: it
opens Vimeos directly.

**What it has:** Home rows; its own section with an *Inicio* tab and **year filters** (four tabs of eight years each,
2026 back to 1995, one row per year with its full paged list); Categories (all movies, all series and the site's 19
genres); search; movie details with synopsis, genres, rating and TMDB id; seasons and episodes.

**Development:** the code lives in `src/` (see the tree above); `npm run build` bundles it with esbuild into the single
`plugin.js` Kino loads. `npm test` runs the offline tests, `npm run validate` builds and checks the manifest with the kit.

Apache-2.0 license (see `LICENSE` and `NOTICE`).
