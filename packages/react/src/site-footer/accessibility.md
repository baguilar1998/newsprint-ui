# Site footer: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. A footer, as a place to jump to, when it stands straight on the page. Inside an `<article>`, `<section>` or `<main>` it is not
   listed, by the rules of HTML.
2. The name, as words, a link or the name of the logo.
3. A navigation area with the name in `label`, "Footer" at first, and the links in it. The link with `aria-current="page"` is read
   out as the current page.
4. The note, as plain text.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `site-footer.test.tsx` and the file beside it.

| What                                                                            | How                                 |
| ------------------------------------------------------------------------------- | ----------------------------------- |
| The footer and its links are places to jump to, and `label` names the links     | Accessible role and name            |
| An empty name, note or list of links leaves nothing behind                      | Elements                            |
| Tab goes through the name, the links and the note, in the order they are seen   | Real key presses                    |
| Focus has a 3px outline, in ink on a block                                      | Measured after a key press          |
| The current page has a 3px underline, also under the mouse                      | Measured                            |
| Links are at least 44px high and wide, even with one letter                     | Measured                            |
| Long words wrap, also with text twice as large                                  | Measured in a 288px space           |
| It is whole in the server's HTML, and React keeps it                            | Server HTML, then hydrated          |
| Every story passes the axe rules, including text contrast                       | Storybook's accessibility check     |
| The current page and focus stay visible in high contrast mode                   | Simulated, in Chromium only         |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone. The space for the bar at the bottom of its screen was only simulated, once, in Chromium.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left, apart from one look at the layout in Chromium.

## Known limits

- Links without a `<ul>` are read out one by one, without how many there are.
- Two navigation areas on one page need different names. The site header calls its own "Main".

## To check with VoiceOver

Open the With Note story in Safari and press Command and F5.

1. Press Control, Option and U, and choose Landmarks with the arrow keys. The list should have a footer, and a navigation area called
   "The museum".
2. Go to the navigation area. It should read three links: Visit, Press and Jobs.
3. Move on. It should read the address and the opening hours.
4. Open Current Page and go to Archives. It should say that this is the current page.
5. Open Many Links. It should say that the list has eight items.
