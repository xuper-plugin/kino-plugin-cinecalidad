import { test } from "node:test";
import assert from "node:assert/strict";
import { splitSlug, itemOf, matchPost } from "../src/org.js";

test(".org slugs are .am's slug plus the year (a repeated name adds -N)", () => {
  assert.deepEqual(splitSlug("batman-ninja-2018"), { slug: "batman-ninja", year: "2018" });
  assert.deepEqual(splitSlug("blade-runner-2049-2017"), { slug: "blade-runner-2049", year: "2017" });
  assert.deepEqual(splitSlug("tornado-1996-2"), { slug: "tornado", year: "1996" });
  assert.deepEqual(splitSlug("2012-2009"), { slug: "2012", year: "2009" });
  assert.deepEqual(splitSlug("sin-anio"), { slug: "sin-anio", year: "" });
});

test("posts become items with .am's refs and ids; animes are series, other kinds are left out", () => {
  const movie = itemOf({
    _id: 44674, type: "movies", slug: "batman-ninja-2018", title: "Batman Ninja (2018)", overview: "Batman &amp; Joker",
    images: { poster: "/thumbs/a_hd.webp", backdrop: "/backdrops/a.webp" }, rating: "5.9", runtime: "85.0", release_date: "2018-03-24",
  });
  assert.deepEqual(movie, {
    id: "m.batman-ninja", ref: "m:batman-ninja~2018", title: "Batman Ninja", kind: "movie",
    poster: "https://cinecalidad.org/wp-content/uploads/thumbs/a_hd.webp",
    year: "2018", overview: "Batman & Joker", rating: 5.9, runtimeMinutes: 85,
  });
  const wide = itemOf({ type: "movies", slug: "batman-ninja-2018", title: "Batman Ninja", images: { backdrop: "/backdrops/a.webp" } }, { backdrop: true });
  assert.equal(wide.backdrop, "https://cinecalidad.org/wp-content/uploads/backdrops/a.webp");
  assert.equal(itemOf({ type: "animes", slug: "basilisk-2005", title: "Basilisk (2005)" }).ref, "s:basilisk~2005");
  assert.equal(itemOf({ type: "wwe", slug: "raw-2024", title: "Raw" }), null);
});

test("matching an .am title: exact name and year first, then a repeated name by year, never another year", () => {
  const posts = [
    { _id: 1, type: "movies", slug: "tornado-2025" },
    { _id: 2, type: "movies", slug: "tornado-1996-2" },
    { _id: 3, type: "movies", slug: "tornado-1996" },
    { _id: 4, type: "tvshows", slug: "breaking-bad-2008" },
    { _id: 5, type: "animes", slug: "basilisk-2005" },
  ];
  assert.equal(matchPost(posts, ["movies"], "tornado", "1996")._id, 3);
  assert.equal(matchPost(posts, ["movies"], "tornado-3", "1996")._id, 2);
  assert.equal(matchPost(posts, ["movies"], "tornado", "")._id, 1);
  assert.equal(matchPost(posts, ["movies"], "tornado", "1999"), null);
  assert.equal(matchPost(posts, ["movies"], "breaking-bad", "2008"), null);
  assert.equal(matchPost(posts, ["tvshows", "animes"], "basilisk", "")._id, 5);
});
