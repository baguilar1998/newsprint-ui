<div align="center">

<img src="https://raw.githubusercontent.com/baguilar1998/newsprint-ui/main/docs/logo.svg" alt="" width="72" height="72">

# Newsprint UI

Styled React components for art, journalism and blogging sites.

[Docs](https://newsprint-ui.netlify.app) · [Storybook](https://newsprint-ui.netlify.app/storybook/) · [Releases](https://newsprint-ui.netlify.app/releases/) · [GitHub](https://github.com/baguilar1998/newsprint-ui)

</div>

<img src="https://raw.githubusercontent.com/baguilar1998/newsprint-ui/main/docs/pages-still.svg" alt="Build sites for magazines, museums and blogs. Flat, coloured shapes form a front page, a gallery and a blog post." width="100%">

## What it is

Newsprint UI is for pages with words and pictures. It has article headers, bylines, pull quotes, captions and artwork labels, beside the buttons, forms, dialogs and tabs every site needs. It is plain CSS on the browser's own elements, with only React underneath, and a theme is one short CSS file.

## Install it

```bash
npm install newsprint-ui
```

It needs React 19. There is a [guide](https://newsprint-ui.netlify.app/start/) for Next.js, React Router, Vite and Astro.

## Use it

```tsx
import "newsprint-ui/styles.css";
import { ArticleHeader, ArticleText, Byline } from "newsprint-ui";

<ArticleHeader title="The blue that came from Berlin" summary="Its colour began as an accident." />
<ArticleText aside={<Byline authors="Ines Calloway" date="18 December 2026" />}>
  <p>Look at the wave for long enough and you stop seeing water.</p>
</ArticleText>
```

It names its fonts but does not include them: Besley, Source Serif 4 and Archivo, all free under the SIL Open Font License. The guides show how to add them.

## Versions

It is early work. While the version starts with 0, a new minor version, such as 0.2.0, can change names and options. The [Releases](https://newsprint-ui.netlify.app/releases/) page says what to do for each one.

## Help and contribute

Report a bug or ask for something in the [issues](https://github.com/baguilar1998/newsprint-ui/issues). To help build it, read [CONTRIBUTING.md](https://github.com/baguilar1998/newsprint-ui/blob/main/CONTRIBUTING.md).

## Licence

[MIT](https://github.com/baguilar1998/newsprint-ui/blob/main/LICENSE)
