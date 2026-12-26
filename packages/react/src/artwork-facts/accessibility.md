# Artwork facts: accessibility

Last checked on 25 December 2026. This covers ArtworkFacts and Fact.

## What a screen reader gets

It is a `<dl>`, the browser's own list of names and values. Each fact is a group with its name first, then its value. A fact
without a value is not in the page at all, so it is not counted or read out.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `artwork-facts.test.tsx` and the files beside it.

| What                                                                             | How                                 |
| -------------------------------------------------------------------------------- | ----------------------------------- |
| Each name comes before its value, in a `<dl>`                                    | The HTML                            |
| Empty facts leave no element, line or space                                      | Elements and measured height        |
| Tab goes through the links in order, and focus has a 3px outline, also on a block | Real key presses                   |
| A link that is alone in a value or a list item can be pressed at least 42px high | Points measured above and below it  |
| Very long words wrap, also with text twice as large                              | Measured from 240px to 640px        |
| Names and values stack when text is twice as large on a phone                    | Measured                            |
| Names are on the right in a page that reads from right to left                   | Measured                            |
| Copied facts have each name and value on its own line                            | The selected text                   |
| The list works in server HTML, and React keeps it                                | Server HTML, then hydrated          |
| Every story passes the axe rules, including text contrast                        | Storybook's accessibility check     |
| Lines stay visible in high contrast mode                                         | Simulated, in Chromium only         |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Pasting into other apps, such as Word or Notes.

## Known limits

- The list has no name unless you give it one. Put a heading above it, such as "Details".
- Screen readers differ in how they read a `<dl>`. Some count the names and values, and some read them as plain text.
- Safari does not call a list without bullets a list, so several values in a `<ul>` may be read as plain lines there. Add
  `role="list"` to the `<ul>` if the number of values matters.
- A link inside a sentence is as high as its words. Only a link that is alone is taller.

## To check with VoiceOver

Open the With Links story in Safari and press Command and F5.

1. Move to the list with Control, Option and Right arrow. It should say "Artist".
2. Move on. It should say "Henri de Toulouse-Lautrec, link".
3. Move on to the end. Each name should come just before its value.
4. Open the Missing Facts story and move through it. It should read Date and Copies, and never say "Size" or "Place".
5. Open the Several Values story. The three colours should follow "Colours", one at a time.
