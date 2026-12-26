# Site header: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. A banner, which readers can jump to. Inside an `article` or a `section`, browsers do not call it a banner.
2. The name of the site, as a link. A logo gives its own description as the name.
3. A navigation area called "Main", or your own `label`, with the links. The current one is read out as the current page.
4. The buttons at the end, outside the navigation area.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `site-header.test.tsx` and the files beside it.

| What                                                                                | How                                          |
| ----------------------------------------------------------------------------------- | -------------------------------------------- |
| The banner, the name and the navigation area have the right roles and names         | Accessible role and name                     |
| Without links there is no navigation area, and without buttons no empty box         | Server HTML                                  |
| Tab goes through the skip link, name, links and buttons in that order               | Real key presses                             |
| Focus has a 3px outline with a 3px gap                                              | Measured after a key press                   |
| The current page and section have a 3px line, also with hover and focus together    | Measured                                     |
| The name and links are at least 44px high and wide, even with one letter            | Measured                                     |
| Long words stay inside, also with text twice as large                               | Measured at 320, 390 and 900px               |
| A logo keeps its shape and is at most 44px high                                     | Measured                                     |
| Colours change on a block, and in a dark header on a light page                     | Measured                                     |
| From right to left, the name is on the right                                        | Measured                                     |
| Every story passes the axe rules, including text contrast                           | Storybook's accessibility check              |
| The line and the focus outline show in high contrast mode                           | Simulated, in Chromium only                  |
| No hover line stays after a tap                                                     | Simulated, in Chromium only                  |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Voice control.

## Known limits

- On a phone, and on a computer zoomed in to about 200%, the buttons are above the links, but Tab reaches the links first. Each
  part still makes sense by itself.
- The links are not a list, so screen readers do not say how many there are. Put them in a `<ul>` if that matters. It looks the
  same.
- `aria-current="true"` is read out as "current", without the word "page".
- The current page is shown by a line only, which is the same line as on hover.

## To check with VoiceOver

Open the With Actions story in Safari and press Command and F5.

1. Press Control, Option and U, and choose Landmarks with the arrow keys. It should list a banner and "Main, with buttons
   navigation".
2. Move to the name. It should say "Proof, link".
3. Move to Works. It should say that it is the current item.
4. Move on past Shows. It should say "Search, button" and "Sign in, button", outside the navigation.
5. Open the With A Logo story and move to the logo. It should say "Proof" once, and that it is a link.
