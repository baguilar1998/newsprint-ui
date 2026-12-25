import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pictures } from "./shared/content.mjs";
import * as band from "./a-band/pages.mjs";
import * as column from "./b-column/pages.mjs";
import * as wall from "./c-wall/pages.mjs";
import * as colour from "./c-colour/pages.mjs";

const here = new URL(".", import.meta.url).pathname;
const directions = [
  { folder: "a-band", name: "A Band", ...band },
  { folder: "b-column", name: "B Column", ...column },
  { folder: "c-wall", name: "C Wall", ...wall },
  { folder: "c-colour", name: "C with colour", ...colour },
];
const pageNames = { article: "Article", artwork: "Artwork", front: "Front page", recipe: "Recipe" };

const sizes = Object.fromEntries(
  Object.keys(pictures).map((key) => {
    const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", `${here}shared/pictures/${key}.jpg`], { encoding: "utf8" });
    return [key, out.match(/\d+$/gm).map(Number)];
  }),
);

const picture = (key, { alt = pictures[key].alt, lazy = false } = {}) => {
  const [width, height] = sizes[key];
  return `<img src="../shared/pictures/${key}.jpg" alt="${alt}" width="${width}" height="${height}"${lazy ? ' loading="lazy"' : ""}>`;
};

picture.ratio = (key) => (sizes[key][0] / sizes[key][1]).toFixed(3);

const mockBar = (folder, page) => `<nav class="mock" aria-label="Mockups">
${directions.map((d) => `<a href="../${d.folder}/${page}.html"${d.folder === folder ? ' aria-current="true"' : ""}>${d.name}</a>`).join("\n")}
<span aria-hidden="true">|</span>
${Object.entries(pageNames).map(([key, name]) => `<a href="${key}.html"${key === page ? ' aria-current="page"' : ""}>${name}</a>`).join("\n")}
<button type="button" data-dark aria-pressed="false">Dark</button>
</nav>`;

for (const { folder, name, fonts, pages } of directions) {
  for (const [key, render] of Object.entries(pages)) {
    const { title, body } = render(picture);
    writeFileSync(`${here}${folder}/${key}.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} (${name})</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap">
<link rel="stylesheet" href="../shared/base.css">
<link rel="stylesheet" href="style.css">
<script src="../shared/mock.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${mockBar(folder, key)}
${body}
</body>
</html>
`);
  }
}

writeFileSync(`${here}index.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Newsprint UI: design directions</title>
<link rel="stylesheet" href="shared/base.css">
<style>
body { padding: 32px 16px; font: 18px/1.5 system-ui, sans-serif; max-width: 720px; margin: auto; }
h2 { margin-top: 32px; } a { display: inline-block; line-height: 44px; margin-right: 20px; }
</style>
</head>
<body>
<h1>Newsprint UI: design directions</h1>
<p>Each direction shows the same four pages. The grey bar on every page switches direction, page and theme.</p>
${directions.map((d) => `<h2>${d.name}</h2>\n<p>${d.idea}</p>\n<p>${Object.entries(pageNames).map(([key, label]) => `<a href="${d.folder}/${key}.html">${label}</a>`).join("")}</p>`).join("\n")}
</body>
</html>
`);
