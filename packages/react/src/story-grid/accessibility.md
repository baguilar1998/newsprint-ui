# Story grid: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

A list, with its name if you give it one, and the number of stories in it. Each story is an article with a headline, which is a link.
The row of pictures adds nothing of its own: no arrows, no buttons and no messages.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `story-grid.test.tsx`.

| What                                                                          | How                              |
| ----------------------------------------------------------------------------- | -------------------------------- |
| It is a list with a name, and empty places are left out of the count          | Accessible role and name         |
| Tab reaches every story in a row that scrolls, and its whole outline shows    | Real key presses, then measured  |
| The outline of a link on the last line is not cut off                         | Measured                         |
| A row without links takes focus with `tabIndex`, and shows it                 | Real key presses                 |
| The page itself never scrolls sideways, and only the row does                 | Measured at 390px                |
| Words under a wide picture are never wider than the screen                    | Measured at 320px                |
| Long words wrap, also with text twice as large                                | Measured at 320px                |
| It works before JavaScript loads                                              | Server HTML, then hydrated       |
| A row starts at the right in a page from right to left                        | Measured                         |
| Every story passes the axe rules, including text contrast                     | Storybook's accessibility check  |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone, and how the scrolling feels under a finger.
- Windows high contrast mode. The grid has only lines above its rows, and text colours.

## Known limits

- Firefox also stops at the row itself with Tab, before the first story. It does this for every area that scrolls.
- If nothing inside takes focus, Safari cannot scroll the row by keyboard. Give the list `tabIndex={0}` and a name.
- While a mouse is over the row, Tab scrolls it as the browser likes, which can leave a headline partly out of sight. Otherwise the
  row would jump back while someone scrolls it.
- Safari does not call a list without bullets a list. `role="list"` is there to change that, but nobody has heard it yet.

## To check with VoiceOver

Open the On A Phone story in Safari and press Command and F5.

1. Move to the first list with Control, Option and Right arrow. It should say "list, 3 items".
2. Move on. It should say "Cut, fold, stitch, repeat, link, heading level 3", and then the category and the author.
3. Keep moving to the third story. The row should scroll, so that you see what is read out.
4. Press Tab and Shift and Tab. Each headline should come fully into view with its outline.
5. Move to the second list. It should say "list, 4 items".
