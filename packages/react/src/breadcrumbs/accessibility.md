# Breadcrumbs: accessibility

Last checked on 26 December 2026.

## What a screen reader gets

1. A navigation area with a name: "Breadcrumbs", or your own `label`.
2. A list, with the number of steps.
3. Each link, and last the name of this page, marked as the current page.

The slashes are made in CSS with empty words, so they are not part of any name.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `breadcrumbs.test.tsx` and the file beside it.

| What                                                                              | How                               |
| --------------------------------------------------------------------------------- | --------------------------------- |
| It is a named area with a list, and only `current` is the current page            | Roles, names and attributes       |
| The slash has empty words                                                         | The style that the browser uses   |
| Tab goes through the links in order, and Enter follows one                        | Real key presses                  |
| Focus has a 3px outline, also on a block and together with hover                  | Measured after a key press        |
| Links are underlined, and this page is not                                        | Measured                          |
| A short word is 44px high and wide to touch                                       | What is under a point             |
| Words in one row are not covered by the links of the next row                     | What is under a point             |
| A slash never starts a line, and nothing sticks out                               | Measured from 160px to 640px wide |
| Long words wrap, also with text twice as large                                    | Measured in a 288px space         |
| The path runs from right to left, also with English names                         | Measured                          |
| It is complete in server HTML, and React keeps it                                 | Server HTML, then hydrated        |
| Focus moves no words, wherever the lines break                                    | Measured from 150px to 420px wide |
| The focus outline does not cross the words of a link on several lines             | Measured in a 170px space         |
| Links and focus show in high contrast mode, and the space around a link does not  | Simulated, in Chromium only       |
| Every story passes the axe rules, including text contrast                         | Storybook's accessibility check   |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone.
- Windows high contrast mode on a real Windows computer.

## Known limits

- Rows of a wrapped path are 36px apart, and each link is 44px high. Where two links are above each other, their areas overlap by
  about 8px and the lower one wins. The words themselves are never covered.
- When a link breaks over two lines in Safari, the focus outline touches the words at the break.
- A browser that does not know empty words for CSS content may read out the slash.
- `current` is plain text, so Tab does not stop there.

## To check with VoiceOver

Open the Basic story in Safari and press Command and F5.

1. Press Control, Option and U, and use the arrow keys to find the landmarks. "Breadcrumbs" should be there.
2. Go to it, and move with Control, Option and the right arrow. It should say a list with 3 items.
3. Go on. It should say "Works, link" and "Prints, link", without a slash.
4. Go to the last item. It should say "Under the Wave off Kanagawa" and "current page".
5. Open Other Language. The area should be called "Fil d’Ariane", in a French voice.
