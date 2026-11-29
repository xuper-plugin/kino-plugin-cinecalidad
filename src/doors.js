// The catalog door (manifest `provides.catalog`): the author's other plugins (Da-Video) find titles here through Kino, and
// Kino opens and plays what they find in this plugin, with its own resolve.
import { catalogDoor, catalogEpisodesDoor } from "./std/catalog.js";
import { search, episodes } from "./catalog.js";

export const proto_catalog_search = catalogDoor(search);
export const proto_catalog_episodes = catalogEpisodesDoor(episodes);
