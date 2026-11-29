import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCards, parseServers, parseEpisodes, parseTitlePage, idOf, tmdbImage, clean } from "../src/parse.js";

const DOOPLAY = `
<article id="post-2881040" class="item movies" data-cf="!"><div class="poster custom"><div class="selt">Película</div>
<div class="squal">Dual 1080p</div><img src="https://image.tmdb.org/t/p/w342//kKBHCrorQRfFMksOXLq38yyDIJK.jpg" alt="Espías a escondidas">
<h3 class="hover_caption_caption"><a href="https://www.cinecalidad.am/ver-pelicula/espias-a-escondidas/"><div class="in_title">Espías a escondidas</div>
<p></p><p>2019</p><p class="custom_synop">El espía más genial del mundo [&hellip;]</p></a></h3></div></article>
<article class="naadb item"><a href="https://ads.example/x"><img src="https://adsanalytics.org/a.gif"></a></article>
<article id="post-2881036" class="item movies" data-cf="!"><div class="poster custom"><div class="selt ">Series</div>
<div class="last-num"><div class="last-s">Temporada 5</div><div class="last-ep">Episodio 3</div></div>
<img src="data:image/png;base64,iVBORw0KGgo=" data-src="https://image.tmdb.org/t/p/w342//qx3SJlAp2RK656TusqKx1qEqVMW.jpg" alt="Power Rangers">
<h3><a href="https://www.cinecalidad.am/ver-serie/power-rangers/"><div class="home_post_content"><div class="in_title">Power Rangers</div>
<p></p><p>1993</p><p class="custom_synop">Recordada serie de televisión</p></div></a></h3></div></article>
<article id="post-1" class="item movies"><a href="https://www.cinecalidad.am/ver-serie/%e5%83%95%e3%82%89/"><div class="in_title">僕ら</div></a></article>`;

const THEME = `<article class="post dfx fcl movies"><header class="entry-header"><h2 class="entry-title">Espías a escondidas</h2>
<div class="entry-meta"> <span class="year">2019</span></div></header><div class="post-thumbnail or-1"><figure>
<img class="trs" src="https://image.tmdb.org/t/p/w342/kKBHCrorQRfFMksOXLq38yyDIJK.jpg" alt="Espías a escondidas" /></figure></div>
<a href="https://www.cinecalidad.am/ver-pelicula/espias-a-escondidas/" class="lnk-blk"></a><div class="post info"><div class="entry-header">
<div class="entry-meta"> <span class="rating fa-star"><span>7.536</span></span><span class="year">2019</span><span class="duration">1h 42m</span></div></div>
<div class="entry-content"><p>El espía más genial del mundo &#8230;</p></div><ul class="details-lst"><li class="rw sm"><span>Genres</span><span>
<a aria-label="Acción" href="https://www.cinecalidad.am/genero-de-la-pelicula/accion/">Acción</a>, <a aria-label="Animación" href="https://www.cinecalidad.am/genero-de-la-pelicula/animacion/">Animación</a></span></li></ul></div></article>`;

test("DooPlay cards: kind from the link, ads skipped, clean poster, year, quality, series badge", () => {
  const items = parseCards(DOOPLAY, (s, e) => `T${s} E${e}`);
  assert.deepEqual(items.map((x) => x.ref), ["m:espias-a-escondidas", "s:power-rangers", "s:%e5%83%95%e3%82%89"]);
  const [movie, series, encoded] = items;
  assert.equal(movie.kind, "movie");
  assert.equal(movie.id, "m.espias-a-escondidas");
  assert.equal(movie.poster, "https://image.tmdb.org/t/p/w342/kKBHCrorQRfFMksOXLq38yyDIJK.jpg");
  assert.equal(movie.year, "2019");
  assert.equal(movie.quality, "Dual 1080p");
  assert.equal(movie.overview, "El espía más genial del mundo");
  assert.equal(series.kind, "series");
  assert.equal(series.poster, "https://image.tmdb.org/t/p/w342/qx3SJlAp2RK656TusqKx1qEqVMW.jpg");
  assert.deepEqual(series.badges, ["T5 E3"]);
  assert.match(encoded.id, /^[A-Za-z0-9._~-]{1,128}$/);
});

test("theme cards (/ver-pelicula/): rating, runtime and genres", () => {
  const [movie] = parseCards(THEME);
  assert.equal(movie.title, "Espías a escondidas");
  assert.equal(movie.rating, 7.5);
  assert.equal(movie.runtimeMinutes, 102);
  assert.deepEqual(movie.genres, ["Acción", "Animación"]);
  assert.equal(movie.overview, "El espía más genial del mundo …");
});

test("ids: Kino's pattern, stable, and distinct for long refs", () => {
  const long1 = "s:" + "%e3%81%a1".repeat(40) + "a";
  const long2 = "s:" + "%e3%81%a1".repeat(40) + "b";
  for (const ref of [long1, long2, "s:saint-seiya-%cf%89-omega"]) assert.match(idOf(ref), /^[A-Za-z0-9._~-]{1,128}$/);
  assert.equal(idOf(long1), idOf(long1));
  assert.notEqual(idOf(long1), idOf(long2));
});

test("servers: the site's order, names without their tags, no trailer", () => {
  const html = `<ul><li id="player-option-1" class="dooplay_player_option  " style="x" data-option="https://vimeos.net/embed-xkal207cf3kx.html">
Vimeos<span>Recomendado</span></li><li id="player-option-2" class="dooplay_player_option  " data-option="https://videoapp.zip/e/movie/485942">Videoapp</li>
<li id="player-option-trailer" class="dooplay_player_option dooplay_player_option_trailer" data-option="https://www.youtube.com/embed/08dHXfIprYE" >Trailer</li></ul>`;
  assert.deepEqual(parseServers(html), [
    { url: "https://vimeos.net/embed-xkal207cf3kx.html", name: "Vimeos" },
    { url: "https://videoapp.zip/e/movie/485942", name: "Videoapp" },
  ]);
});

test("episodes: both address schemes, every season, sorted", () => {
  const li = (s, e, slug, title) => `<li class="mark-${s}"><div class="imagen"><img data-src="https://image.tmdb.org/t/p/w185/${slug}.jpg" class="lazy" src=""></div>
<div class="numerando">S${s}-E${e}</div><div class="episodiotitle"><a href="https://www.cinecalidad.am/ver-el-episodio/${slug}/">${title}</a></div></li>`;
  const html = `<ul class="episodios">${li(2, 1, "tmdb-15804-s2-e1", "Episodio 1")}${li(1, 2, "breaking-bad-1x2", "El gato &#8211; bolsa")}${li(1, 1, "breaking-bad-1x1", "Principio del fin")}</ul>`;
  const eps = parseEpisodes(html);
  assert.deepEqual(eps.map((e) => [e.season, e.number, e.ref]), [
    [1, 1, "e:breaking-bad-1x1"], [1, 2, "e:breaking-bad-1x2"], [2, 1, "e:tmdb-15804-s2-e1"],
  ]);
  assert.equal(eps[1].title, "El gato – bolsa");
  assert.equal(eps[0].still, "https://image.tmdb.org/t/p/w185/breaking-bad-1x1.jpg");
});

test("title page: skips the site's own h1, reads synopsis, rating, genres and the TMDB id", () => {
  const html = `<h1 class="h1titlecc">Cinecalidad</h1><h1>Batman Ninja</h1>
<img data-src="https://image.tmdb.org/t/p/w342//zaw7PQ7GvTliBVmfg2o8OJfhWjU.jpg" class="alignnone">
<td style="text-align:justify;"><p>Batman viaja a Japón.</p></p><span><strong>TMDB</strong> <b>5.87</b>/10</span>
<p><span><strong>Género:</strong><a href="https://www.cinecalidad.am/genero-de-la-pelicula/accion/">Acción</a></span>
<li class="dooplay_player_option" data-option="https://videoapp.zip/e/movie/485942">Videoapp</li>`;
  assert.deepEqual(parseTitlePage(html), {
    title: "Batman Ninja",
    poster: "https://image.tmdb.org/t/p/w342/zaw7PQ7GvTliBVmfg2o8OJfhWjU.jpg",
    overview: "Batman viaja a Japón.",
    genres: ["Acción"],
    rating: 5.9,
    ids: { tmdb: 485942 },
  });
});

test("text helpers", () => {
  assert.equal(tmdbImage("https://image.tmdb.org/t/p/w185//a.jpg"), "https://image.tmdb.org/t/p/w185/a.jpg");
  assert.equal(clean(" <b>Caf&eacute;</b>&nbsp; Society&#8217;s "), "Café Society’s");
});
