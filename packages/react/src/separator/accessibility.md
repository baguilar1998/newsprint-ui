# Separator: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

1. A separator. All three horizontal looks are the browser's own `<hr>`, and they are all read the same.
2. A vertical one is a `<span>` with `role="separator"` and `aria-orientation="vertical"`.
3. Nothing at all, when it has `aria-hidden`.

It cannot get focus, and nobody can move it. It is not the bar between two panes that ARIA also calls a separator.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `separator.test.tsx` and the files beside it.

| What                                                                       | How                             |
| -------------------------------------------------------------------------- | ------------------------------- |
| Each look has the role of a separator, and a vertical one says so          | Role and attribute              |
| With `aria-hidden` there is no separator                                   | Role                            |
| A vertical one can stand in a paragraph in HTML from the server            | Server HTML, then hydrated      |
| A vertical one grows with the text and does not move the lines apart       | Measured, at 200%               |
| It keeps its width and height in a grid, a row and a column                | Measured                        |
| Every look shows in high contrast mode                                     | Simulated, in Chromium only     |
| Every story passes the axe rules                                           | Storybook's accessibility check |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. They differ in how they say it, and some skip it.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- A page printed on paper. The lines are borders, which browsers print also when they leave out backgrounds.

## Known limits

- The thin line is about 1.6:1 against a white page. It must not be the only sign of something that readers need to know.
- It is hidden from screen readers only if you ask for it. The component cannot know if a line has a meaning.
- When a row with a vertical one wraps, the line can end up alone at the end or the start of a line.

## To check with VoiceOver

Open the Line and the Details stories in Safari and press Command and F5.

1. Read the Line story with Control, Option and Right arrow. It should say something like "separator" once, between Collection and
   Shop.
2. Read the Details story. It should say the date and the reading time, and nothing between them.
