# Popover: accessibility

Last checked on 30 December 2026. This covers Popover and Footnote.

## What a screen reader gets

**Popover**, for links and buttons:

1. A button that is collapsed or expanded. The browser adds this, also before JavaScript starts.
2. When it opens, focus stays on the button, because the reader may only want to know what is there. The panel is next in reading order
   and in Tab order: a group with your `label` as its name, then a list with the number of its rows.
3. Normal links and buttons. There is no `role="menu"`: that role promises that the arrow keys move and that Tab leaves, and it hides
   that a row is a link.

**Footnote**, for words to read:

1. A button in the sentence: "Note 1", or the word itself. It is said once.
2. When it opens, focus goes to the note. Nothing inside needs a press, so without this a screen reader would say "expanded" and not
   the note. It has the role `note`, the same name as its button, and its own words as its description.
3. Tab goes to a link in the note, and then on in the sentence.

Both close with Escape, with a second press on the button and with a press outside, and focus goes back to the button. When Tab moves
out of the panel it closes too, so that it does not cover what has focus. There is no close button, because the button that opened it is
always beside it, and it is a toggle for a finger and for a screen reader.

The browser does all of this, apart from closing on Tab, closing after a followed link, and going back to the button after a mouse click
in Safari.

## How the mark in a sentence is made

The words of the mark are a `<label>`, and its button lies over them, empty, with the mark as its name. Words inside a button fail in
three ways that we measured in all three browsers:

- They never break over two lines, so a long mark becomes a block in the middle of the sentence.
- A comma after them can start the next line, and a number can leave its word.
- The code behind the reading view of Firefox removes every button, and the word in it. It keeps this mark, with the note in brackets.

The button owns the words (`aria-owns`), so they are said once. Where a screen reader does not know `aria-owns`, it says the word twice.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `popover.test.tsx` and the files beside it.

| What                                                                                     | How                                              |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------ |
| It opens and closes with a press on its button, and closes with Escape and a press outside | Mouse and real key presses                      |
| Focus goes back to the button after Escape                                               | Focus, after a mouse and after a keyboard        |
| Tab reaches each link inside, goes on, and closes it                                     | Real key presses                                 |
| It opens before JavaScript starts, and stays open without a warning when React starts    | The server's HTML                                |
| A followed link closes it, and the next Tab goes on from its place                       | Mouse and real key presses                       |
| The name of the group and the note, and the words of the note as its description         | Names as the browser computes them               |
| The mark is said once, and a closed note not at all                                      | The accessibility tree, in Chromium only         |
| It stays 16px from the sides of a 320px window, also with text twice as large            | Measured                                         |
| Many words scroll, below or above the button, or over it in a low window                 | Measured                                         |
| Without anchor positioning it opens whole, in the middle of the window                   | Measured, with those styles taken away           |
| A mark adds nothing to the height of a line, and does not cover the words beside it      | Measured                                         |
| A mark on two lines opens and closes from both                                           | Mouse                                            |
| A comma stays with its mark, and a number with its word                                  | Measured at every width from 90 to 420px         |
| Copying a sentence gives the mark and not the note                                       | The browser's selection                          |
| In a dialog and a drawer, Escape closes only the popover first                           | Focus and real key presses                       |
| Every row is at least 44px high, along its whole width                                   | Measured with touch, in Chromium only            |
| The note stands in brackets on paper                                                     | In Chromium by a test, in the others by eye      |
| Its edge, the line under a word and the focus are visible in high contrast mode          | Simulated, in Chromium only                      |
| Every story passes the axe rules, with the panels of Every State open                    | Storybook's accessibility check                  |

## The size of a mark

A number has an area of about 14 by 31px. That is less than the 24 by 24px of WCAG 2.5.8, which makes an exception for a target in a
sentence. It is as high as its line and as wide as it can be without covering the words beside it. A word is wider.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The role `note`, its description and `aria-owns` are the parts
  that differ most between them.
- A real phone: a tap on a number, and a tap outside in Safari on an iPhone.
- Safari's own reading view, and real paper.
- Windows high contrast mode on a real Windows computer.
- The `Link` of Next.js and React Router. The test uses a link that a router would stop, not a real router.
- An old browser without anchor positioning. The tests take the styles away instead.

## Known limits

- A press on the page behind a dialog closes the popover and the dialog together. The browser does this.
- After a second mouse click on the button in Safari, focus is on the page and not on the button. After Escape it is on the button.
- Before JavaScript starts, a press on the second line of a long mark opens the note, but a second press there does not close it.
  Escape, a press outside and a press on the first line do.
- A reader who selects everything on the page while a note is open also copies that note.
- The outline for focus is not drawn around a note, as with the title of a dialog. The panel that appears shows where focus is.

## To check with VoiceOver

Open the Source story in Safari and press Command and F5.

1. Read the sentence with Control, Option and A. It should say "Note 1", a button, after "Berlin", once, and none of the note.
2. Move to "Note 1" and press Control, Option and Space. It should say "Note 1", and then "Jens Bartoll" and the rest of the source.
3. Press Tab. It should say the title of the source, a link.
4. Press Escape. It should go back to "Note 1, button, collapsed".
5. Open the Word story. It should say "ukiyo-e" once, as a button. If it says the word twice, write it down in "Known limits".
6. Open the Account story and press "Account". It should say "expanded". Control, Option and the right arrow should go to "Your
   account, group", and a list of 4 items.
