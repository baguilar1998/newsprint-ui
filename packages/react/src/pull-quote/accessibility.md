# PullQuote: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. A figure. Its name is the source, when there is one.
2. A quotation, with the words.
3. The source, as the figure's caption.

With `aria-hidden="true"` it gets nothing at all, not even the source.

**Why it is read out by default.** A pull quote often repeats a sentence from the article, and hearing it twice is a small
annoyance. But the component cannot know whether its words are in the article. If it hid them and they were not, some readers would
never get them, and nobody would notice. So hiding is a choice, made with the browser's own attribute.

## Checked by tests

In Chromium, Firefox and WebKit. The tests are in `pull-quote.test.tsx`.

| What                                                                           | How                                    |
| ------------------------------------------------------------------------------ | -------------------------------------- |
| It is a quotation, and the source is the name of the figure                    | Accessible role and name               |
| `aria-hidden` hides it from screen readers, and it stays visible               | Accessible role                        |
| No empty caption or block when the source or the words are missing             | Server and browser HTML                |
| Dark text on every block, also in the dark theme                               | Colours, in both themes                |
| On a phone, the words double in size when the reader's text does               | Measured with text at 200%             |
| Long words wrap, also with text twice as large                                 | Measured in a 288px space              |
| A link inside is underlined, and shows a 3px outline on focus                  | Real key presses, also in dark         |
| The empty column moves to the left in a right to left language                 | Measured                               |
| All words are in the server's HTML, and React keeps it                         | Server HTML, then hydrated             |
| Every story passes the axe rules, including text contrast                      | Storybook's accessibility check        |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone.
- Windows high contrast mode. The colour of the block disappears there, and space keeps the quote apart.

## Known limits

- On a wide screen the words follow the width of the window, so they grow late when a reader zooms in. They are already at least
  42px there.
- A link inside a hidden pull quote can still get focus. Leave out `aria-hidden` when there is a link.
- Screen readers differ in what they say for a figure and a quotation. Some say nothing.

## To check with VoiceOver

Open the With Source story in Safari and press Command and F5.

1. Move into the page with Control, Option and Right arrow. It should say that there is a figure, with "Ruth Abara, in Letters".
2. Go on. It should say "Look twice", perhaps with "blockquote".
3. Go on to the source. It should say "Ruth Abara, in" and then "Letters, link".
4. Open the Repeats The Article story. It should read the paragraph once, and then nothing more.
5. Open the Basic story. It should read the sentence, with no source.
