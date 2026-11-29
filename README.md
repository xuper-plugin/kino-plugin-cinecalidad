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

También aparece en la búsqueda de plugins de Kino.

Kino pide tres permisos en rojo: *abrir páginas web ocultas para encontrar el video*, *reproducir video desde cualquier
servidor que indique* y *conectarse a cualquier servidor público* (solo https, nunca tu red local). Hacen falta para
Videoapp, que arma su video con JavaScript, y para los servidores que cambian de dominio.

Necesita el plugin **Kino Resolver** (`xuper-plugin/kino-plugin-kino-resolver`), como los demás plugins de xuper-plugin:
mientras falte, la pantalla de CineCalidad muestra el botón para instalarlo y no reproduce nada.

## Qué trae

- **Inicio de Kino**: doce filas — recién agregadas, lo más visto hoy, estrenos del año, series, animes, novelas, Netflix, Disney+, Prime
  Video, acción, comedia y terror.
- **Una pantalla propia** (la pantalla estándar de los plugins de xuper-plugin), que se abre desde el menú:
  - un **destacado con slides** arriba (fondo ancho, sinopsis y botón para abrir la ficha);
  - siete pestañas, de hasta ocho filas cada una: *Inicio*, *Películas*, *Series*, *Animes*, *Géneros*, *Plataformas* y
    *Años*;
  - **Filtros**, un botón justo debajo del destacado: abre una hoja con tipo, géneros, año (desde 1950), plataformas, idiomas, países y calidad, que se
    combinan entre sí (por ejemplo *Películas · Terror · 2024 · Netflix*); «Ver resultados» abre la lista de Kino con más
    páginas;
  - la búsqueda y los **Ajustes** con el estado de los dos sitios.
  Necesita Kino 0.9.91 o más nuevo.
- **La sección de siempre** («CineCalidad») con ocho pestañas, organizada como el *Explorar* de cinecalidad.org; cada
  fila abre su lista completa por páginas:
  - *Inicio*: recién agregadas, lo más visto hoy, estrenos del año, películas, series, animes, novelas y lo más visto de
    la semana.
  - *Películas*, *Series* y *Animes*: las populares de hoy y una fila por género de ese tipo.
  - *Géneros*: los 17 géneros del sitio.
  - *Plataformas*: Netflix, Disney+, Prime Video, HBO Max, Paramount+, Crunchyroll, ViX y Claro video.
  - *2026 – 2011* y *2010 – 1995*: una fila por año.
- **Categorías** (24 mosaicos): todas las películas, series, animes y novelas; audio latino, audio castellano y
  subtituladas; títulos de México, España, Colombia, Argentina, Corea del Sur y Japón; en 4K; y diez géneros.
- **Búsqueda**, **ficha** de película con sinopsis, géneros, nota y su id de TMDB, y **temporadas y episodios** con imagen.
- **Sitio de respaldo**: si cinecalidad.am no responde, todo sale de cinecalidad.org (ver abajo).
- **Da-Video** busca también aquí (la puerta `catalog`: búsqueda y episodios) y abre y reproduce lo que encuentra en
  CineCalidad.

## Sitio de respaldo

[cinecalidad.org](https://cinecalidad.org/) es otra cara del mismo sitio: el mismo catálogo y los mismos enlaces de
video, servidos por la API JSON de su aplicación. El plugin usa cinecalidad.am y pasa a cinecalidad.org cuando .am no
responde, viene vacío o no tiene el título; tras una caída deja de esperar a .am durante tres minutos.

- Inicio, la sección, categorías, búsqueda, fichas, episodios y reproducción funcionan desde cualquiera de los dos.
- Las agrupaciones que solo tiene .org (animes, novelas, un tipo por género, plataformas, idiomas, países y 4K) salen
  siempre de .org: si .org se cae, esas filas no aparecen y el resto sigue desde .am.
- Un título es el mismo en los dos: .org lo nombra como .am más el año (`batman-ninja` → `batman-ninja-2018`), así que la
  biblioteca y *Continuar viendo* no se duplican al cambiar de sitio.
- Encuentra en .org todas las películas y casi todas las series de .am (55 de 60 en una muestra); faltan las que .org
  guarda con su nombre original («Policías de Chicago» es *Chicago P.D.*).
- **Ajustes ▸ CineCalidad** muestra si responde cada sitio.

## Servidores

| Servidor | Cómo se abre |
| --- | --- |
| Vimeos | el Resolver lo lee y devuelve el HLS directo: 480p y 720p, audio español e inglés (se eligen en *Servidor y calidad* y *Audio y subtítulos*) |
| Videoapp | la página oculta de Kino (`kino.browser.capture`) |

Kino abre el primero que funcione y deja los demás en el menú **Servidor**.

## Cómo está hecho

El código está en `src/`, un módulo por responsabilidad; `npm run build` lo junta con esbuild en el único `plugin.js`
que Kino carga (y que va firmado).

```
src/
  plugin.js     las funciones que Kino llama (solo reexporta)
  screen.js     la pantalla propia: la pantalla estándar (std/) con las pestañas, el destacado y los filtros
  filters.js    la hoja de Filtros y la lista que abre «Ver resultados»
  std/          la pantalla estándar de los plugins de xuper-plugin (copia de _standard, versión 1.11.2)
  terms.js      géneros, plataformas, idiomas, países y calidades por los que se agrupa
  years.js      los años que se listan
  logo.js       el ícono como dirección data: para la barra
  catalog.js    Inicio, la sección y sus pestañas, categorías, listas, búsqueda, ficha y episodios
  play.js       resolve: servidores del título → Resolver → página oculta
  backup.js     cinecalidad.am primero, cinecalidad.org si .am se cae o no tiene el título
  am.js         cinecalidad.am: páginas, listas y servidores
  org.js        cinecalidad.org: su API JSON con las mismas refs que .am, y sus filtros
  parse.js      lectores del HTML de .am (sin red)
  refs.js       las refs de cada título, comunes a los dos sitios
  settings.js   las líneas de estado de Ajustes
  i18n.js       todos los textos, en español e inglés
test/           pruebas sin red (y que plugin.js esté al día con src/)
sdk/            el kit de Kino: validador y ejecutor local
```

```
npm install
npm test            # pruebas sin red
npm run validate    # compila plugin.js y valida el manifiesto con el kit
node sdk/run.mjs . section y2010
node sdk/run.mjs --provider ../kino-plugin-kino-resolver . resolve m:batman-ninja~2018
```

Licencia Apache-2.0 (ver `LICENSE` y `NOTICE`).

---

<a name="english"></a>
# CineCalidad for Kino

A [Kino](https://github.com/kinotvapp/kino-light) plugin for Latin American Spanish **movies and series** from
[CineCalidad](https://www.cinecalidad.am/). Unofficial: the catalog and the videos belong to the site and their hosts;
this plugin only lists and opens them inside Kino.

**Install:** in Kino, **Settings ▸ Plugins ▸ Add**, and paste `xuper-plugin/kino-plugin-cinecalidad` (it is also in
Kino's plugin search). Kino asks for three permissions shown in red: hidden web pages to find the video, video from any
server, and any public server (https only, never your home network). It needs the **Kino Resolver** plugin, like the
author's other plugins: while it is missing, CineCalidad's screen offers to install it and nothing plays.

**Its own screen** (xuper-plugin's standard screen, Kino 0.9.91 or newer): a hero with slides, seven tabs (Inicio,
Movies, Series, Anime, Genres, Platforms, Years) and a **Filters** button under the slider whose sheet combines type, genres, year
(back to 1950), platforms, languages, countries and quality; «Show results» opens Kino's own paged list. Kino's Home gets
eleven rows.

**What it has:** Home rows; its own section with eight tabs laid out like cinecalidad.org's *Explorar* (Inicio; Movies,
Series and Anime by genre; Genres; Platforms: Netflix, Disney+, Prime Video, HBO Max, Paramount+, Crunchyroll, ViX; and
two year tabs, 2026 back to 1995, one row per year), each row opening its full paged list; 24 Categories tiles (all
movies, series, anime and telenovelas; Latin American Spanish, Castilian Spanish and subtitled; titles from Mexico,
Spain, Colombia, Argentina, South Korea and Japan; 4K; ten genres); search; movie details with synopsis, genres, rating
and TMDB id; seasons and episodes.

**Backup site:** cinecalidad.org serves the same catalog and the same video links through its app's JSON API. The plugin
reads cinecalidad.am and switches to cinecalidad.org when .am does not answer, comes back empty or lacks the title (and
stops waiting for .am for three minutes after it fails). A title keeps the same ref and id on both sites (.org names it
like .am plus the year), so the library never doubles up. Settings shows whether each site answers.

**Development:** the code lives in `src/` (see the tree above); `npm run build` bundles it with esbuild into the single
`plugin.js` Kino loads. `npm test` runs the offline tests, `npm run validate` builds and checks the manifest with the kit.

Apache-2.0 license (see `LICENSE` and `NOTICE`).
