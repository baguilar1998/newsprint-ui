# Accordion: accessibility

Last checked on 26 December 2026. This covers Accordion and AccordionItem.

## What a screen reader gets

It is the browser's own `<details>` and `<summary>`, with a real heading inside the summary.

- **Chromium** passes on something to press that says whether it is open, then the heading with its level. This was seen in its
  accessibility tree.
- **Safari and Firefox:** not known. Some screen readers may leave out the heading, because it is inside something to press. The
  title is read out either way.
- A closed part is hidden from everybody, so nothing in it is read out and Tab skips its links.
- The arrow is hidden from screen readers.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `accordion.test.tsx` and the files beside it.

| What                                                                                         | How                                |
| -------------------------------------------------------------------------------------------- | ---------------------------------- |
| Tab reaches each title. Enter and Space open and close it                                    | Real key presses                   |
| Tab skips a link in a closed part, and reaches it in an open one                             | Real key presses                   |
| The title is a heading, level 3 or the one you set                                           | The HTML                           |
| With one at a time, the pressed title stays in place while a long part above it closes       | Measured after every painted frame, to 1px |
| The same in a box that scrolls by itself                                                     | Measured                           |
| A link opens the part and shows its title, also when it is pressed again                     | Real clicks                        |
| It opens and closes before JavaScript loads, and React keeps what the reader opened          | Server HTML, then hydrated         |
| The whole row is at least 44px high, in both themes, and opens the part                      | Measured, and a real click         |
| Focus has a 3px outline with a 3px gap, on the page and on a block                           | Measured after a key press         |
| A part grows and shrinks smoothly, and one that starts open does not move                    | Measured in every frame            |
| Nothing moves for people who ask for less motion                                             | Simulated, in Chromium only        |
| An open part does not cut off a focus outline inside it                                      | Computed style                     |
| Long words wrap, also with text twice as large                                               | Measured in a 288px space          |
| Every story passes the axe rules, including text contrast                                    | Storybook's accessibility check    |
| The line, the arrow and focus are visible in high contrast mode                              | Simulated, in Chromium only        |
| A tap leaves no underline behind                                                             | Simulated touch, in Chromium only  |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- **The browser's search on a page.** Tests cannot use it. Browsers say it opens a closed part in Chrome, in Firefox from version
  148 and in Safari from version 26.2.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- In Safari, the search opens the part but may not scroll to the words. This is WebKit bug 304174.
- A link to something inside a closed part opens it without JavaScript. A link to the part itself needs JavaScript.
- With your own state, a part that the reader opens before JavaScript loads is not reported to `onToggle`.
- Browsers without `<details name>`, from before September 2024, let several parts be open with `oneAtATime`.
- Printing leaves out closed parts.
- For the quarter of a second in which a part closes, Tab can still reach a link inside it.
- Browsers without `::details-content`, such as Safari before 18.4, open and close a part at once.

## To check the search by hand

Do this in Chrome, Firefox and Safari.

1. Open the Several story by itself, in a new tab, and leave every part closed.
2. Press Command and F, and type "harbour".
3. The part Getting here should open, with the word marked.

## To check with VoiceOver

Open the One At A Time story in Safari and press Command and F5.

1. Press Control, Option and the right arrow until you hear "Woodcut". It should also say that it is expanded.
2. Go on to "Etching". It should say that it is collapsed.
3. Press Control, Option and Space. It should say that it is expanded.
4. Go back to "Woodcut". It should now be collapsed.
5. Press Control, Option, Command and H. Note whether it stops at each title as a heading.
