import { article, artwork, front, pictures, recipe } from "../shared/content.mjs";

export const idea = "Closest to Bevy. One heavy sans, full-width blocks of colour for each category, and rows with a strong line above.";
export const fonts = "family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900";

const tone = (category) => `data-tone="${category.toLowerCase()}"`;
const label = (category) => `<p class="label"><span class="square" ${tone(category)}></span>${category}</p>`;

const header = (current) => `<header class="top wrap">
<a class="name" href="front.html">Proof</a>
<nav aria-label="Main">${[["Stories", "front"], ["Works", "artwork"], ["Shows", ""]].map(([name, page]) => `<a href="${page ? `${page}.html` : "#"}"${page === current ? ' aria-current="page"' : ""}>${name}</a>`).join("")}</nav>
</header>`;

const footer = (name) => `<footer class="bottom wrap"><b>${name}</b><a href="#">About</a><a href="#">Terms</a><a href="#">Privacy</a></footer>`;

const facts = (list) => `<dl class="facts">${list.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>`;

const row = (story, picture) => `<li class="row">
<div>${label(story.category)}<h3><a href="article.html">${story.title}</a></h3></div>
<div>${story.summary ? `<p>${story.summary}</p>` : ""}<p class="soft">By ${story.author}${story.date ? `, ${story.date}` : ""}</p></div>
${story.picture ? picture(story.picture, { alt: "", lazy: true }) : ""}
</li>`;

const body = (picture) => article.body.map(([kind, text, caption]) => ({
  p: () => `<p>${text}</p>`,
  h: () => `<h2>${text}</h2>`,
  q: () => `<blockquote class="wide" ${tone(article.category)}><p>${text}</p></blockquote>`,
  f: () => `<figure class="wide">${picture(text)}<figcaption>${caption} <span class="soft">${pictures[text].credit}</span></figcaption></figure>`,
})[kind]()).join("\n");

export const pages = {
  article: (picture) => ({
    title: article.title,
    body: `${header("front")}
<main id="main">
<div class="band split" ${tone(article.category)}>
<div class="words"><p>${article.category}</p><h1>${article.title}</h1><p class="line">${article.summary}</p><p>By <a href="#">${article.author}</a>, ${article.date}</p></div>
${picture(article.picture)}
</div>
<p class="caption wrap">${article.caption} <span class="soft">${pictures[article.picture].credit}</span></p>
<div class="reading wrap">
<aside><p class="soft">${article.length}</p><p>${article.authorNote}</p><p class="actions"><button class="button" type="button">Save</button><button class="button" type="button">Share</button></p></aside>
${body(picture)}
</div>
<section class="wrap"><h2 class="section">More stories</h2><ul>${front.stories.slice(0, 3).map((s) => row(s, picture)).join("")}</ul></section>
</main>
${footer("Proof")}`,
  }),

  artwork: (picture) => ({
    title: artwork.title,
    body: `${header("artwork")}
<main id="main">
<div class="band work" data-tone="work">
<div class="plate">${picture(artwork.picture)}</div>
<div class="words"><h1>${artwork.title}</h1><p class="line"><a href="#">${artwork.artist}</a></p><p>${artwork.life}</p><p class="actions"><button class="button solid" type="button">Save</button><button class="button" type="button">View larger</button></p></div>
</div>
<div class="wrap about"><div class="text">${artwork.text.map((t) => `<p>${t}</p>`).join("")}</div>
<dl class="list">${artwork.facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl></div>
<section class="wrap"><h2 class="section">More works</h2><ul class="works">${artwork.related.map((w) => `<li>${picture(w.picture, { alt: "", lazy: true })}<h3><a href="#">${w.title}</a></h3><p>${w.artist}</p><p class="soft">${w.date}</p></li>`).join("")}</ul></section>
</main>
${footer("Proof")}`,
  }),

  front: (picture) => ({
    title: "Proof",
    body: `${header("front")}
<main id="main">
<h1 class="hidden">Proof, a magazine about art and print</h1>
<div class="band split" ${tone(article.category)}>
<div class="words"><p>${article.category}</p><h2 class="title"><a href="article.html">${article.title}</a></h2><p class="line">${article.summary}</p><p>By ${article.author}, ${article.date}</p></div>
${picture(article.picture)}
</div>
<section class="wrap"><h2 class="section">New stories</h2><ul>${front.stories.slice(0, 3).map((s) => row(s, picture)).join("")}</ul></section>
<ul class="blocks">
${[front.opinion, front.stories[3], front.stories[4]].map((s) => `<li ${tone(s.category)}><h3><a href="article.html">${s.title}</a></h3><div><p>${s.summary}</p><p>${s.category}, by ${s.author}</p></div></li>`).join("\n")}
</ul>
<div class="wrap two">
<section><h2 class="section">Shows</h2><ul>${front.shows.map((s) => `<li class="plain"><h3><a href="#">${s.title}</a></h3><p>${s.place}</p><p class="soft">${s.until}</p></li>`).join("")}</ul></section>
<section><h2 class="section">Short reads</h2><ul>${front.short.map((s) => `<li class="plain"><h3><a href="article.html">${s.title}</a></h3>${label(s.category)}<p class="soft">By ${s.author}</p></li>`).join("")}</ul></section>
</div>
</main>
${footer("Proof")}`,
  }),

  recipe: (picture) => ({
    title: recipe.title,
    body: `<header class="top wrap"><a class="name" href="recipe.html">Bevy</a><form role="search"><input type="search" aria-label="Search recipes" placeholder="Search recipes"></form><nav aria-label="Main"><a href="#" aria-current="page">Recipes</a><a href="#">Activity</a><a href="#">Sign in</a></nav></header>
<main id="main">
<div class="band split recipe" ${tone(recipe.category)}>
<div class="words"><h1>${recipe.title}</h1><p class="line">${recipe.line}</p><p>By <a href="#">${recipe.author}</a>. <b>★ ${recipe.rating}</b> ${recipe.ratings}, ${recipe.saves}.</p><p class="actions"><button class="button solid" type="button">Save</button><button class="button" type="button">Share</button></p></div>
${picture(recipe.picture)}
</div>
<div class="make" ${tone(recipe.category)}>
<section class="measures"><div class="bar"><h2>Measures</h2><div class="units" role="group" aria-label="Units"><button type="button" data-unit="oz" aria-pressed="true">oz</button><button type="button" data-unit="ml" aria-pressed="false">ml</button></div></div>
<p>${recipe.shelf}</p>
<ul>${recipe.measures.map(([oz, unit, ml, name, have]) => `<li><button type="button" data-measure aria-pressed="false"><span class="amount"><span data-oz="${oz}" data-ml="${ml}">${oz}</span> <small data-unit-name>${unit}</small></span><span><span class="ingredient">${name}</span>${have ? `<small>${have}</small>` : ""}</span></button></li>`).join("")}</ul></section>
<section class="method"><div class="bar"><h2>Method</h2></div><ol>${recipe.steps.map((s, i) => `<li><b>${i + 1}</b><span>${s}</span></li>`).join("")}</ol></section>
</div>
<div class="wrap">${facts(recipe.facts)}
<section class="notes"><div><h2>Sol’s notes</h2><p>${recipe.notes}</p></div>
<div><h2 class="section">How it went</h2><ul class="three">${recipe.reviews.map(([who, score, text, when]) => `<li><p><a href="#">${who}</a> gave it <b>${score} out of 5</b></p><p class="said">${text}</p><p class="soft">${when}</p></li>`).join("")}</ul></div></section>
<section><h2 class="section">Try next</h2><ul>${recipe.more.map((r) => `<li class="row"><div><h3><a href="#">${r.title}</a></h3><p class="soft">${r.line}</p>${label(r.category)}</div><p>${r.mix}</p><p><b>★ ${r.rating}</b>, ${r.saves}<br>By ${r.author}</p></li>`).join("")}</ul></section></div>
</main>
${footer("Bevy")}`,
  }),
};
