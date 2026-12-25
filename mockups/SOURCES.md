# Mockup sources

Checked on 25 December 2026. All pictures are free to use, and were resized to 1600px at most.

## Pictures

The ten artworks are public domain and come from The Metropolitan Museum of Art's Open Access collection, which it shares under CC0. Frames, dark backdrops and a facing page were cropped off `poster`, `horse-fair`, `quilt`, `apples`, `cake` and `algae`.

| File | Work | Artist | Date | Number |
|---|---|---|---|---|
| `wave.jpg` | [Under the Wave off Kanagawa](https://www.metmuseum.org/art/collection/search/45434) | Katsushika Hokusai | ca. 1830–32 | JP1847 |
| `rain-bridge.jpg` | [Sudden Shower over Shin-Ōhashi Bridge and Atake](https://www.metmuseum.org/art/collection/search/55433) | Utagawa Hiroshige | 1857 | JP2522 |
| `poster.jpg` | [Aristide Bruant, at His Cabaret](https://www.metmuseum.org/art/collection/search/333995) | Henri de Toulouse-Lautrec | 1893 | 32.88.17 |
| `bouquet.jpg` | [Bouquet of Flowers](https://www.metmuseum.org/art/collection/search/437379) | Odilon Redon | ca. 1900–1905 | 56.50 |
| `quilt.jpg` | [Honeycomb Quilt](https://www.metmuseum.org/art/collection/search/13878) | Elizabeth Van Horne Clarkson | ca. 1830 | 23.80.75 |
| `cake.jpg` | [Still Life with Cake](https://www.metmuseum.org/art/collection/search/11737) | Raphaelle Peale | 1818 | 59.166 |
| `horse-fair.jpg` | [The Horse Fair](https://www.metmuseum.org/art/collection/search/435702) | Rosa Bonheur | 1852–55 | 87.25 |
| `staircase.jpg` | [Wooden Staircase at Chartres](https://www.metmuseum.org/art/collection/search/283108) | Henri-Jean-Louis Le Secq | 1852 | 2005.100.35 |
| `algae.jpg` | [Photographs of British Algae: Cyanotype Impressions](https://www.metmuseum.org/art/collection/search/286656) | Anna Atkins | 1843–53 | 2005.100.557 (1–154) |
| `apples.jpg` | [Apples](https://www.metmuseum.org/art/collection/search/435866) | Paul Cézanne | 1878–79 | 61.103 |

`margarita.jpg` is [a photo by El Nuevo Doge](https://commons.wikimedia.org/wiki/File:Margarita_de_lim%C3%B3n,_Mazatl%C3%A1n,_23_de_noviembre_de_2022_02.jpg) on Wikimedia Commons, CC0.

## Fonts

Loaded from Google Fonts, so the mockups need the internet to look right. No font files are in this repo. All are under the SIL Open Font License: Schibsted Grotesk (A), Newsreader (B), Besley, Source Serif 4 and Archivo (C).

## Text

Written for these mockups. *Proof*, its writers, the shows and their venues are invented. The facts about the artworks come from the museum's records and general art history, and have not been checked by an editor. The recipe is sample text from Bevy's own mockups, with made-up ratings and reviews.

## Changing a page

Text is in `shared/content.mjs`, and each direction has its own `pages.mjs` and `style.css`. `c-colour` reuses the pages and styles of `c-wall` and only adds the category colours. After editing an `.mjs` file, run `node mockups/build.mjs` on a Mac.
