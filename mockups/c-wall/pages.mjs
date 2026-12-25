import { article, artwork, front, pictures, recipe } from "../shared/content.mjs";

export const idea = "A gallery. Slab headlines, serif reading text and sans controls. Pictures hang at one height, thin lines only in lists, and one bright yellow block at most on each page.";
export const fonts = "family=Archivo:ital,wght@0,400..700;1,400..700&family=Besley:ital,wght@0,400..900;1,400..900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700";

const tone = (category) => `data-category="${category.toLowerCase()}"`;
const label = (category) => `<span class="category" ${tone(category)}>${category}</span>`;

const header = (name, links) => `<header class="top grid"><a class="name" href="${name === "Bevy" ? "recipe" : "front"}.html">${name}</a><nav aria-label="Main">${links.map(([text, href, current]) => `<a href="${href}"${current ? ' aria-current="page"' : ""}>${text}</a>`).join("")}</nav></header>`;
const proof = (current) => header("Proof", [["Stories", "front.html", current === "front"], ["Works", "artwork.html", current === "artwork"], ["Shows", "#"], ["Search", "#"]]);
const footer = (name) => `<footer class="bottom grid"><b class="name">${name}</b><nav aria-label="Footer"><a href="#">About</a><a href="#">Terms</a><a href="#">Privacy</a></nav></footer>`;

const hang = (items, picture) => `<ul class="hang">${items.map((i) => `<li style="--ratio: ${picture.ratio(i.picture)}">${picture(i.picture, { alt: "", lazy: true })}<h3><a href="${i.href ?? "article.html"}">${i.title}</a></h3><p>${i.artist ? `${i.artist}, ${i.date}` : `${label(i.category)}, by ${i.author}`}</p></li>`).join("")}</ul>`;

const body = (picture) => article.body.map(([kind, text, caption]) => ({
  p: () => `<p>${text}</p>`,
  h: () => `<h2>${text}</h2>`,
  q: () => `<blockquote class="block grid" ${tone(article.category)}><p>${text}</p></blockquote>`,
  f: () => `<figure>${picture(text)}<figcaption>${caption} <span>${pictures[text].credit}</span></figcaption></figure>`,
})[kind]()).join("\n");

export const pages = {
  article: (picture) => ({
    title: article.title,
    body: `${proof("front")}
<main id="main">
<div class="head grid" ${tone(article.category)}><h1>${article.title}</h1><p class="line">${article.summary}</p></div>
<figure class="bleed">${picture(article.picture)}<figcaption class="grid"><span class="caption">${article.caption} <span>${pictures[article.picture].credit}</span></span></figcaption></figure>
<div class="reading grid">
<aside><p><b>By <a href="#">${article.author}</a></b></p><p>${article.date}</p><p>${label(article.category)}, ${article.length}</p><p class="actions"><button class="button" type="button">Save</button><button class="button" type="button">Share</button></p></aside>
${body(picture)}
</div>
<section><h2 class="section">More stories</h2>${hang(front.stories.slice(0, 4), picture)}</section>
</main>
${footer("Proof")}`,
  }),

  artwork: (picture) => ({
    title: artwork.title,
    body: `${proof("artwork")}
<main id="main">
<div class="gallery"><div class="hung">${picture(artwork.picture)}</div>
<div class="wall-label"><h1>${artwork.title}</h1><p class="artist"><a href="#">${artwork.artist}</a></p><p>${artwork.life}</p>${artwork.text.map((t) => `<p class="serif">${t}</p>`).join("")}<p class="actions"><button class="button solid" type="button">View larger</button><button class="button" type="button">Save</button></p></div></div>
<section class="grid details"><h2>Details</h2><dl class="list">${artwork.facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl></section>
<section><h2 class="section">Hanging nearby</h2>${hang(artwork.related.map((w) => ({ ...w, href: "#" })), picture)}</section>
</main>
${footer("Proof")}`,
  }),

  front: (picture) => ({
    title: "Proof",
    body: `${proof("front")}
<main id="main">
<h1 class="hidden">Proof, a magazine about art and print</h1>
<article class="lead">${picture(article.picture)}<div ${tone(article.category)}><h2><a href="article.html">${article.title}</a></h2><p class="line">${article.summary}</p><p>${article.category}, by ${article.author}</p></div></article>
<section><h2 class="section">New stories</h2>${hang([front.stories[0], front.stories[1], front.stories[2]], picture)}</section>
<article class="block opinion" ${tone(front.opinion.category)}><div><h2><a href="article.html">${front.opinion.title}</a></h2><p class="line">${front.opinion.summary}</p><p>${front.opinion.category}, by ${front.opinion.author}</p></div>${picture(front.opinion.picture, { alt: "" })}</article>
<section class="grid listing"><h2>Shows</h2><ul>${front.shows.map((s) => `<li><h3><a href="#">${s.title}</a></h3><p>${s.place}</p><p>${s.until}</p></li>`).join("")}</ul></section>
<section class="grid listing"><h2>Short reads</h2><ul>${[...front.short, front.stories[3]].map((s) => `<li><h3><a href="article.html">${s.title}</a></h3><p>${label(s.category)}, by ${s.author}</p></li>`).join("")}</ul></section>
</main>
${footer("Proof")}`,
  }),

  recipe: (picture) => ({
    title: recipe.title,
    body: `${header("Bevy", [["Recipes", "#", true], ["Activity", "#"], ["Search", "#"], ["Sign in", "#"]])}
<main id="main">
<div class="head grid" ${tone(recipe.category)}><h1>${recipe.title}</h1><div class="line"><p>${recipe.line}</p><p class="meta">${recipe.category}, by <a href="#">${recipe.author}</a>. ★ ${recipe.rating} ${recipe.ratings}, ${recipe.saves}.</p><p class="actions"><button class="button solid" type="button">Save</button><button class="button" type="button">Share</button></p></div></div>
<div class="make">
${picture(recipe.picture)}
<section class="block measures" ${tone(recipe.category)}><div class="bar"><h2>Measures</h2><div class="units" role="group" aria-label="Units"><button type="button" data-unit="oz" aria-pressed="true">oz</button><button type="button" data-unit="ml" aria-pressed="false">ml</button></div></div>
<ul>${recipe.measures.map(([oz, unit, ml, name, have]) => `<li><button type="button" data-measure aria-pressed="false"><span class="amount"><span data-oz="${oz}" data-ml="${ml}">${oz}</span> <small data-unit-name>${unit}</small></span><span class="ingredient">${name}${have ? `<small>${have}</small>` : ""}</span></button></li>`).join("")}</ul></section>
</div>
<section class="grid details method"><h2>Method</h2><ol>${recipe.steps.map((s) => `<li>${s}</li>`).join("")}</ol></section>
<section class="grid details"><h2>Details</h2><dl class="list">${recipe.facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}<div><dt>Sol’s notes</dt><dd>${recipe.notes}</dd></div></dl></section>
<section class="grid listing"><h2>How it went</h2><ul>${recipe.reviews.map(([who, score, text, when]) => `<li><p class="serif">${text}</p><p><a href="#">${who}</a>, ${score} out of 5, ${when}</p></li>`).join("")}</ul></section>
<section class="grid listing"><h2>Try next</h2><ul>${recipe.more.map((r) => `<li><h3><a href="#">${r.title}</a></h3><p>${r.mix}</p><p>${label(r.category)}, by ${r.author}. ★ ${r.rating}</p></li>`).join("")}</ul></section>
</main>
${footer("Bevy")}`,
  }),
};
