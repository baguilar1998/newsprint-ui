# Card: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

1. The picture, only when its `alt` has words.
2. The title, as a heading of the chosen level, with one link inside if there is one.
3. The details, the text and the buttons, in the order they are seen.

The card itself has no role. In a `StoryGrid`, each card is an item of a list.

The title's link also covers the picture and the empty parts for a mouse or a finger. Nothing about that is read out, and it adds no
second link.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `card.test.tsx` and `card.high-contrast.test.tsx`.

| What                                                                                   | How                             |
| -------------------------------------------------------------------------------------- | ------------------------------- |
| The title is a heading of the right level, and the level never changes its size        | Accessible role and level       |
| The picture and the empty parts open the title's link, with one link and one tab stop  | Measured, and real key presses  |
| Links, words and buttons after the title are not covered                               | Measured, and a real click      |
| The mouse on the picture underlines the title, and the card stays in place             | A real mouse move               |
| Focus has a 3px outline                                                                | A real key press, and measured  |
| Quiet buttons and notices have another colour than the card, also on a block           | Measured                        |
| A picture that does not load leaves no gap                                             | Measured                        |
| Long words wrap, also with text twice as large                                         | Measured in a 288px space       |
| Right to left, the picture stands on the right                                         | Measured                        |
| The server's HTML is complete, and the picture can be pressed before JavaScript starts | Server HTML, then hydrated      |
| Every story passes the axe rules, including text contrast                              | Storybook's accessibility check |
| The card keeps an edge in high contrast mode                                           | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Voice control.

## Known limits

- Without JavaScript, the place of a picture that did not load stays open.
- The link lies over the picture. A right click there opens the menu of the link, not of the image.
- A quiet button differs little from the card in colour. Its words say what it does, and they are bold.
- The component cannot see the rest of the page, so it does not warn about a skipped heading level.
- If several cards have the same button, each needs its own `aria-label`.

## To check with VoiceOver

Open the Book story in Safari and press Command and F5.

1. Press Control, Option, Command and H. It should say "The number under a print", "heading level 3" and "link".
2. Move on with Control, Option and Right arrow. It should read the author with the price, and then the sentence.
3. Open the Event story. It should start with the title and not stop at the picture, because its `alt` is empty.
4. Open Row and move to the list. It should say "Memberships, list, 3 items". The buttons should say "Join as Student" and so on.
