# Newsprint UI

Styled React components for art, journalism and blogging sites. Plain CSS, with no other component library underneath.

**Early work.** It is not on npm yet. While the version starts with 0, things may change.

```tsx
import "newsprint-ui/styles.css";
import { ArticleHeader, ArticleText, Byline } from "newsprint-ui";

<ArticleHeader title="The blue that came from Berlin" summary="Its colour began as an accident." />
<ArticleText aside={<Byline authors="Ines Calloway" date="18 December 2026" />}>
  <p>Look at the wave for long enough and you stop seeing water.</p>
</ArticleText>
```

It needs React 19. It names its fonts but does not include them: Besley, Source Serif 4 and Archivo, all free under the SIL Open
Font License.

[Docs](https://newsprint-ui.netlify.app) · [Storybook](https://newsprint-ui.netlify.app/storybook/) ·
[GitHub](https://github.com/baguilar1998/newsprint-ui)

The code is under the MIT licence.
