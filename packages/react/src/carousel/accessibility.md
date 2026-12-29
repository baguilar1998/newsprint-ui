# Carousel: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

1. A group with the name in `label`.
2. A list with every slide in it, also the ones out of sight, and the number of slides.
3. Two buttons, "Previous" and "Next". The one that cannot go further is dimmed.
4. The count, such as "1 to 3 of 8". It is read out after a press on an arrow, and not while the reader moves through the slides.

It is not called a "carousel" and the slides are not called "slides", as in the ARIA pattern. A list says the same with words that
screen readers already know in every language.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `carousel.test.tsx` and the files beside it.

| What                                                                                  | How                                  |
| ------------------------------------------------------------------------------------- | ------------------------------------ |
| The group and both arrows have names, and every word can be replaced                  | Accessible role and name             |
| Tab reaches the row, every story with its whole outline, and then the arrows          | Real key presses, then measured      |
| The arrow keys scroll the row, and its focus shows                                    | Real key presses                     |
| At the end, the arrow keeps its focus and does nothing                                | Real key presses                     |
| The count is live after an arrow has focus, and not when focus is in the slides       | Attribute                            |
| The arrows bring in every slide whole, at seven widths, in both directions of reading | Measured, in Chromium only           |
| Quick presses, slow computers and swipes leave the right count                        | Real scrolling                       |
| It goes at once for people who ask for less motion                                    | Simulated, in Chromium only          |
| The arrows are at least 44px                                                          | Measured, in Chromium only           |
| Long words stay in 320px with text twice as large                                     | Measured                             |
| Every slide is in the HTML of the server, and the arrows wait for JavaScript          | Server HTML, then hydrated           |
| Every story passes the axe rules, including text contrast                             | Storybook's accessibility check      |
| The arrows, the dimmed arrow and focus stay clear in high contrast mode               | Simulated, in Chromium only          |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and words, not that they are
  read out.
- A real phone, and how the scrolling feels under a finger.
- Windows high contrast mode on a real Windows computer.

## Known limits

- The row is always a stop for Tab, also when there are links in it. Safari could not scroll it by keyboard otherwise.
- Its scrollbar is hidden, because the arrows and the count say the same.
- Safari does not focus a button on a click. There, the first count after a click may not be read out.
- While a mouse is over the row, Tab scrolls it as the browser likes, which can leave a headline partly out of sight.

## To check with VoiceOver

Open the Stories story in Safari and press Command and F5.

1. Move to the first item with Control, Option and Right arrow. It should say "Works in the show, group", and then "list, 5 items".
2. Move through the list. Every story should be read, and the row should scroll along.
3. Move on to the arrows. It should say "Previous, dimmed, button" and "Next, button", if the row is at its start.
4. Press Next with Control, Option and Space. It should say the new count once.
5. Press it until the end. It should then say that the button is dimmed.
