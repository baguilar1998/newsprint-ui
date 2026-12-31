<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
  <img src="docs/logo.svg" alt="" width="72" height="72">
</picture>

# Newsprint UI

Styled React components for art, journalism and blogging sites.

[![npm version](https://img.shields.io/npm/v/newsprint-ui?label=npm&color=171717)](https://www.npmjs.com/package/newsprint-ui)
[![Latest tag](https://img.shields.io/github/v/tag/baguilar1998/newsprint-ui?label=tag&color=171717)](https://github.com/baguilar1998/newsprint-ui/tags)
[![CI](https://github.com/baguilar1998/newsprint-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/baguilar1998/newsprint-ui/actions/workflows/ci.yml)
[![MIT licence](https://img.shields.io/badge/licence-MIT-171717)](LICENSE)

</div>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="docs/pages-still-dark.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/pages-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/pages-dark.svg">
  <img src="docs/pages.svg" alt="Build sites for magazines, museums and blogs. The same flat, coloured shapes form a front page, then a gallery with a visitor, then a blog post." width="100%">
</picture>

## What it is

Newsprint UI is for pages with words and pictures. It has article headers, bylines, pull quotes, captions and artwork labels, beside
the buttons, forms, dialogs and tabs every site needs. It is plain CSS on the browser's own elements, with only React underneath, and
a theme is one short CSS file.

[Read the docs](https://newsprint-ui.netlify.app), or see every component in every state in
[Storybook](https://newsprint-ui.netlify.app/storybook/).

## Use it

A change that can break your site comes only in a new major version, such as 2.0. The
[Releases](https://newsprint-ui.netlify.app/releases/) page says what to do for each one.

```bash
npm install newsprint-ui
```

```tsx
import "newsprint-ui/styles.css";
import { ArticleHeader } from "newsprint-ui";

<ArticleHeader
  title="The blue that came from Berlin"
  summary="Its colour began as an accident."
/>;
```

It needs React 19. The fonts are not included; the docs show how to load them.

## Contribute

Bug reports, better words and small fixes are all welcome. For a new component, open an issue first.
[CONTRIBUTING.md](CONTRIBUTING.md) shows how to set it up, and how to run the docs.

## Contributors

<a href="https://github.com/baguilar1998/newsprint-ui/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=baguilar1998/newsprint-ui&max=100" alt="Everyone who has contributed to Newsprint UI">
</a>

## Support

If Newsprint UI helps you, you can [buy me a coffee](https://buymeacoffee.com/YOUR-USERNAME).

## Licence

The code is under the [MIT licence](LICENSE). The pictures come from [museums and photographers](mockups/SOURCES.md) that share them
freely.
