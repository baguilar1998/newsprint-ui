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
| `pnpm check-changesets origin/main` | Says if your branch still needs one                                                                     |

To try your change in your own site before it is released, run `pnpm --filter newsprint-ui... build` and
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
```

GitHub runs these checks again on your pull request, with the picture tests and the four example apps. If this is your first one here,
the checks wait until a maintainer starts them. They need no passwords, so they work the same from a fork.

### Say what changed

If your change reaches people who install the library, run `pnpm changeset`. It asks what changed and writes it down for the next
release. Commit the file it makes. This is for anything in `packages/react` or `packages/tokens`, because the tokens ship inside
`newsprint-ui`. Always choose `newsprint-ui`, never the tokens.

If nobody will notice the change, such as tidier code, run `pnpm changeset --empty`. Tests, stories and docs need nothing.

Never change the version or `CHANGELOG.md` yourself. A robot does both, in the pull request "Prepare the next release".

### New pictures

If you change how something looks, the check `browsers (test:pictures)` fails. The approved pictures are made on Linux, and the ones
you make on a Mac or Windows stay on your computer. To make new ones without Linux:

1. Push your branch.
2. On GitHub, open **Actions**, choose **New pictures**, then **Run workflow**, and choose your branch. On a fork, do this in your
   fork, and turn on its workflows first.
3. The pictures that changed are added to your branch in a new commit. Look at each one in the pull request.
4. The checks wait for a maintainer after that commit. Pushing any commit of your own starts them too.

## Version numbers

| The change                                                  | Before 1.0 | From 1.0 |
| ----------------------------------------------------------- | ---------- | -------- |
| A fix                                                       | patch      | patch    |
| A small addition that breaks nothing, such as a new option  | patch      | minor    |
| A new component                                             | minor      | minor    |
| A new look on purpose: other colours, sizes, space or type  | minor      | minor    |
| Something that can break a site                             | minor      | major    |

**It breaks a site** if it renames or removes a component, option, CSS class, data attribute, token or file that people import, or
if it needs a newer React. Start that changeset with `Breaking:` and say how to update, with the old and the new code.

**A change people can see** is a fix when the old look was a mistake: it did not match the docs or the design, or it was hard to
read. If the old look was right and we now want another, it is a new look. Say in the changeset what people will see. If a new look
can push other things on a page out of place, or a CSS variable gets another meaning, treat it as something that can break a site.

Before 1.0, do not choose "major". It would release 1.0, so a check stops it.

By sending a change you agree that it is published under the MIT licence.
