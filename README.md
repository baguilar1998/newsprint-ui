# Newsprint UI

Styled React components for art, journalism and blogging sites. Plain CSS, with no other component library underneath.

**Early work.** Button is the only component so far, and it is not on npm yet.

## Work on it

You need Node 24.11 or later, and pnpm 12.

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

The code is under the MIT licence.
