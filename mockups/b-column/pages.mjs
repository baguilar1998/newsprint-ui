import { article, artwork, front, pictures, recipe } from "../shared/content.mjs";

export const idea = "A newspaper. One serif for everything, thin rules between columns, captions in the margin and no filled colour.";
export const fonts = "family=Newsreader:ital,opsz,wght@0,6..72,300..800;1,6..72,300..800";

const header = (name, links, left, right) => `<header class="top">
<div class="plate-line"><span>${left}</span><a class="name" href="${name === "Bevy" ? "recipe" : "front"}.html">${name}</a><a href="#">${right}</a></div>
<nav aria-label="Main">${links.map(([text, href, current]) => `<a href="${href}"${current ? ' aria-current="page"' : ""}>${text}</a>`).join("")}</nav>
</header>`;
const proof = (current) => header("Proof", [["Stories", "front.html", current === "front"], ["Works", "artwork.html", current === "artwork"], ["Shows", "#"], ["Letters", "#"]], "Friday 18 December 2026", "Sign in");
const footer = (name) => `<footer class="bottom"><b>${name}</b><a href="#">About</a><a href="#">Terms</a><a href="#">Privacy</a></footer>`;

const story = (s, picture, size = "") => `<article class="story ${size}">${picture && s.picture ? picture(s.picture, { alt: "", lazy: true }) : ""}<p class="label">${s.category}</p><h3><a href="article.html">${s.title}</a></h3>${s.summary ? `<p>${s.summary}</p>` : ""}<p class="by">${s.author}</p></article>`;

const body = (picture) => article.body.map(([kind, text, caption]) => ({
  p: () => `<p>${text}</p>`,
  h: () => `<h2>${text}</h2>`,
  q: () => `<blockquote><p>${text}</p></blockquote>`,
  f: () => `<figure>${picture(text)}<figcaption>${caption} <span class="by">${pictures[text].credit}</span></figcaption></figure>`,
})[kind]()).join("\n");

export const pages = {
  article: (picture) => ({
    title: article.title,
    body: `${proof("front")}
<main id="main" class="page">
<div class="head"><p class="label">${article.category}</p><h1>${article.title}</h1><p class="line">${article.summary}</p><p class="by">By <a href="#">${article.author}</a></p></div>
<div class="reading">
<figure class="lead">${picture(article.picture)}<figcaption>${article.caption} <span class="by">${pictures[article.picture].credit}</span></figcaption></figure>
<aside><p>${article.date}</p><p>${article.length}</p><p>${article.authorNote}</p><p><button class="button" type="button">Save</button> <button class="button" type="button">Share</button></p></aside>
${body(picture)}
</div>
<section><h2 class="section">More stories</h2><div class="cols four">${front.stories.slice(0, 4).map((s) => story(s, picture)).join("")}</div></section>
</main>
${footer("Proof")}`,
  }),

  artwork: (picture) => ({
    title: artwork.title,
    body: `${proof("artwork")}
<main id="main" class="page">
<figure class="plate">${picture(artwork.picture)}</figure>
<div class="head small"><h1>${artwork.title}</h1><p class="line"><a href="#">${artwork.artist}</a>, ${artwork.date}</p><p><button class="button" type="button">View larger</button> <button class="button" type="button">Save</button></p></div>
<div class="cols entry"><div class="text">${artwork.text.map((t) => `<p>${t}</p>`).join("")}</div>
<dl class="list">${artwork.facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl></div>
<section><h2 class="section">More works</h2><div class="cols four">${artwork.related.map((w) => `<article class="story work">${picture(w.picture, { alt: "", lazy: true })}<h3><a href="#">${w.title}</a></h3><p>${w.artist}, ${w.date}</p></article>`).join("")}</div></section>
</main>
${footer("Proof")}`,
  }),

  front: (picture) => ({
    title: "Proof",
    body: `${proof("front")}
<main id="main" class="page">
<h1 class="hidden">Proof, a magazine about art and print</h1>
<div class="cols front">
<article class="lead-story">${picture(article.picture)}<p class="label">${article.category}</p><h2><a href="article.html">${article.title}</a></h2><p class="line">${article.summary}</p><p class="by">${article.author}</p></article>
<div>${story(front.stories[0], picture)}${story(front.stories[2])}</div>
<div>${story(front.opinion, null, "opinion")}${front.short.map((s) => story(s, null, "short")).join("")}</div>
</div>
<section><h2 class="section">This week</h2><div class="cols three">${[front.stories[1], front.stories[4], front.stories[3]].map((s) => story(s, picture)).join("")}</div></section>
<section><h2 class="section">Shows</h2><table><thead class="hidden"><tr><th>Show</th><th>Where</th><th>When</th></tr></thead><tbody>${front.shows.map((s) => `<tr><th scope="row"><a href="#">${s.title}</a></th><td>${s.place}</td><td>${s.until}</td></tr>`).join("")}</tbody></table></section>
</main>
${footer("Proof")}`,
  }),

  recipe: (picture) => ({
    title: recipe.title,
    body: `${header("Bevy", [["Recipes", "#", true], ["Activity", "#"], ["Search", "#"]], "Drinks by people who make them", "Sign in")}
<main id="main" class="page">
<div class="head"><p class="label">${recipe.category}</p><h1>${recipe.title}</h1><p class="line">${recipe.line}</p><p class="by">By <a href="#">${recipe.author}</a>. ★ ${recipe.rating} ${recipe.ratings}, ${recipe.saves}.</p><p><button class="button solid" type="button">Save</button> <button class="button" type="button">Share</button></p></div>
<div class="cols make">
<section class="measures"><div class="bar"><h2>Measures</h2><div class="units" role="group" aria-label="Units"><button type="button" data-unit="oz" aria-pressed="true">oz</button><button type="button" data-unit="ml" aria-pressed="false">ml</button></div></div>
<ul>${recipe.measures.map(([oz, unit, ml, name, have]) => `<li><button type="button" data-measure aria-pressed="false"><span class="amount"><span data-oz="${oz}" data-ml="${ml}">${oz}</span> <small data-unit-name>${unit}</small></span><span>${name}${have ? `<small>${have}</small>` : ""}</span></button></li>`).join("")}</ul>
<dl class="list">${recipe.facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl></section>
<section class="method">${picture(recipe.picture)}<h2>Method</h2><ol>${recipe.steps.map((s, i) => `<li><b>${i + 1}</b><span>${s}</span></li>`).join("")}</ol><p class="note">${recipe.notes} <span class="by">${recipe.author}</span></p></section>
</div>
<section><h2 class="section">How it went</h2><div class="cols three">${recipe.reviews.map(([who, score, text, when]) => `<article class="story"><p class="said">“${text}”</p><p class="by"><a href="#">${who}</a>, ${score} out of 5, ${when}</p></article>`).join("")}</div></section>
<section><h2 class="section">Try next</h2><div class="cols three">${recipe.more.map((r) => `<article class="story"><p class="label">${r.category}</p><h3><a href="#">${r.title}</a></h3><p>${r.line}</p><p class="mix">${r.mix}</p><p class="by">${r.author}, ★ ${r.rating}</p></article>`).join("")}</div></section>
</main>
${footer("Bevy")}`,
  }),
};
