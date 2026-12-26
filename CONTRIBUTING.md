# Helping with Newsprint UI

Thank you for wanting to help. Bug reports, better words and small fixes are all welcome.

## Before you build something

- **A bug or a mistake in the docs:** open an issue, or send a pull request straight away.
- **A new component or a new option:** open an issue first. The library stays small on purpose, so say which page on a real art, news
  or blog site needs it.

## Set it up

You need Node 24.11 or later, and pnpm 12.

```bash
pnpm install
pnpm build
pnpm exec playwright install chromium firefox webkit
pnpm storybook
```

| Command                          | What it does                                                                                               |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `pnpm storybook`                 | Every component in every state, on port 6006                                                               |
| `pnpm run docs`                  | The docs site, on port 6007                                                                                |
| `pnpm test`                      | Colours, behaviour in Chromium, Firefox and WebKit, accessibility rules on every story, and the docs pages |
| `pnpm test:pictures`             | Compares screenshots with the approved ones                                                                |
| `pnpm test:examples`             | Installs the packed library in the four example apps and tests them                                        |
| `pnpm lint` and `pnpm typecheck` | Code style and types                                                                                       |
| `pnpm changeset`                 | Describes a change for the next release                                                                    |

To try the library in your own site before it is on npm, run `pnpm --filter newsprint-ui... build` and
`pnpm --filter newsprint-ui pack`, and install the file.

## Where things are

| Folder                     | What is in it                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `packages/tokens`          | Colours, type and spacing as design token files. The source for the CSS and for Figma |
| `packages/react`           | The published package, `newsprint-ui`. One folder for each component                  |
| `apps`                     | Storybook and the docs site                                                           |
| `examples`                 | Next.js, React Router, Vite and Astro                                                 |
| `docs/design-direction.md` | The approved design                                                                   |
| `mockups`                  | Pictures of the design. Not code to build on                                          |

## What we agree on

- Components are styled, and built on the browser's own elements. No other component library underneath.
- Good defaults first. An option needs a real page that asks for it.
- Every word a component shows or reads out can be replaced.
- No gradients, shadows, rounded cards or small all-caps labels. Components stand still, apart from
  the few in "Movement" in the design.
- Text and controls meet WCAG 2.2 AA. Focus is always visible, and controls are at least 44px high.
- As few code comments as possible.

The whole design is in [docs/design-direction.md](docs/design-direction.md).

## One folder for each component

Look at `packages/react/src/button` first. A folder holds:

| File                      | What is in it                                      |
| ------------------------- | -------------------------------------------------- |
| `<name>.tsx`, `<name>.css` | The component                                      |
| `<name>.stories.tsx`      | Every state, in both themes, light and dark        |
| `<name>.test.tsx`         | What it does, in Chromium, Firefox and WebKit      |
| `<name>.pictures.test.tsx` | Pictures of it                                     |
| `examples/`               | The code shown in the docs                         |
| `<name>.mdx`              | Its docs page                                      |
| `accessibility.md`        | What was checked, and what was not                 |

Also add it to `packages/react/src/index.ts`, `packages/react/src/styles/index.css` and
`packages/react/src/every-component.test.tsx`.

## Before you send it

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm changeset
```

`pnpm changeset` asks what changed and writes it down for the next release. The shared pictures are made on
Linux, by the check on GitHub. The ones you make on a Mac stay on your computer. If you change how something looks, the picture check
fails and keeps its new pictures as `pictures`. Look at them, then put them in place of the old ones.

By sending a change you agree that it is published under the MIT licence.
