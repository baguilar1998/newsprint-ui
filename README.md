# Newsprint UI

Styled React components for art, journalism and blogging sites. Plain CSS, with no other component library underneath.

![A magazine's front page made with Newsprint UI: a slab headline on a blue block beside Hokusai's wave, and three pictures hung at one height.](docs/front-page.jpg)

**Early work.** It is not on npm yet.

- **Made for pages with words and pictures.** Article headers, bylines, pull quotes, captions with credits, artwork labels and story
  grids, beside buttons, forms, dialogs, tabs and accordions.
- **Its own code.** Built on the browser's own elements, with only React underneath.
- **Yours to change.** A theme is a short CSS file. Every word a component shows or reads out can be replaced.
- **Checked.** Every component is tested in Chromium, Firefox and WebKit. What was checked, and what was not, is written down for each.

## Use it

Until it is on npm, make the package yourself with `pnpm --filter newsprint-ui... build` and `pnpm --filter newsprint-ui pack`, and
install the file. Then load the styles once, and use a component:

```tsx
import "newsprint-ui/styles.css";
import { ArticleHeader, ArticleText, Byline } from "newsprint-ui";

export default function Article() {
  return (
    <article>
      <ArticleHeader title="The blue that came from Berlin" summary="Its colour began as an accident." />
      <ArticleText aside={<Byline authors="Ines Calloway" date="18 December 2026" />}>
        <p>Look at the wave for long enough and you stop seeing water.</p>
      </ArticleText>
    </article>
  );
}
```

It needs React 19. It names its fonts but does not include them: Besley, Source Serif 4 and Archivo, all free under the SIL Open
Font License. The docs show how to load them, and how to use others. Run `pnpm docs` to read them.

## Work on it

[CONTRIBUTING.md](CONTRIBUTING.md) says how to help. You need Node 24.11 or later, and pnpm 12.

```bash
pnpm install
pnpm build
pnpm exec playwright install chromium firefox webkit
```

| Command                          | What it does                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------ |
| `pnpm storybook`                 | Every component in every state, on port 6006                                               |
| `pnpm docs`                      | The docs site, on port 6007                                                                |
| `pnpm test`                      | Colours, behaviour in Chromium, Firefox and WebKit, accessibility rules on every story, and the docs pages |
| `pnpm test:pictures`             | Compares screenshots with the approved ones                                                |
| `pnpm test:examples`             | Installs the packed library in the four example apps and tests them                        |
| `pnpm lint` and `pnpm typecheck` | Code style and types                                                                       |
| `pnpm changeset`                 | Describes a change for the next release                                                    |

## Where things are

| Folder                     | What is in it                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `packages/tokens`          | Colours, type and spacing as design token files. The source for the CSS and for Figma |
| `packages/react`           | The published package, `newsprint-ui`. One folder for each component                  |
| `apps`                     | Storybook and the docs site                                                           |
| `examples`                 | Next.js, React Router, Vite and Astro                                                 |
| `docs/design-direction.md` | The approved design                                                                   |
| `mockups`                  | Pictures of the design. Not code to build on                                          |

The code is under the MIT licence. The pictures come from [museums and photographers](mockups/SOURCES.md) that share them freely.
