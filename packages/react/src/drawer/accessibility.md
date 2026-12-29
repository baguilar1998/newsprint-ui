# Drawer: accessibility

Last checked on 29 December 2026. A Drawer is made from a Dialog, so what is true for `../dialog/accessibility.md` is true here too.

## What a screen reader gets

1. A modal dialog with the title as its name.
2. Focus on the title, a second level heading.
3. A button called "Close", or your own `closeText`, straight after the title.
4. Your own content. A menu in a `<nav>` is a named group of links, with the number of links in each list.

Everything behind the drawer is out of reach until it closes. The browser does this, not our code.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `drawer.test.tsx` and the files beside it.

| What                                                                                       | How                                       |
| ------------------------------------------------------------------------------------------ | ----------------------------------------- |
| Focus starts on the title, and goes back to the button for each way of closing             | Focus, with your own state and with a ref |
| A link to a place on this page closes it, and the next Tab goes on from that place         | Mouse and real key presses                |
| A link that opens a new tab or downloads a file leaves it open                             | Events                                    |
| Tab reaches every link of a menu and stays inside                                          | Real key presses                          |
| It comes from the right side, in both directions of reading                                | Measured                                  |
| A strip of the page stays in sight at 320px, also with text twice as large                 | Measured                                  |
| Title and buttons stay visible with long content on a 320 by 568 phone                     | Measured                                  |
| Long words wrap, also with text twice as large                                             | Measured on a 320px phone                 |
| The page behind does not scroll, and is in the same place afterwards                       | Mouse wheel                               |
| Every link in a menu is at least 44px high, along its whole row                            | Measured, in Chromium only                |
| Every story passes the axe rules, with the drawers of Every State open                     | Storybook's accessibility check           |
| It opens without movement for people who ask for less motion                               | Simulated, in Chromium only               |
| Its edge is visible in high contrast mode                                                  | Simulated, in Chromium only               |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone: the bars of the browser that come and go, the space around a camera or a home bar, and the page behind while a
  finger scrolls.
- Windows high contrast mode on a real Windows computer.
- The `Link` of Next.js and React Router. The test uses a link that a router would stop, not a real router.

## Known limits

- With a router, the button that opened the drawer has focus after a link is followed. Move focus to the new page yourself, as after
  any other link.
- A click on a link closes the drawer without asking `onCancel`, because the reader is leaving.
- It cannot be pushed away with a finger. The close button, Escape and a press on the page behind close it.
- Some screen readers may say the title twice: as the name of the dialog and as the heading in focus.

## To check with VoiceOver

Open the Contents story in Safari and press Command and F5.

1. Move to "In this story" and press Control, Option and Space. It should say that this is a dialog, and "In this story".
2. Press Control, Option and the right arrow. It should say "Close, button", then "Parts of this story, navigation", and a list of
   4 items. It should never reach the page behind.
3. Press Control, Option and Space on "Under the wave". The drawer should close, and reading should go on at that heading.
4. Open it again and press Escape. It should go back to the button and say "In this story, button".
