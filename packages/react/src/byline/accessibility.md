# Byline: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

Plain paragraphs, in the order they are shown: the names, the date, then your own lines. Several names are read as one sentence:
"By Ines Calloway, Marc Oyelaran and Tomas Adeyemi". Each linked name is its own link.

An Avatar in `avatars` is not read, because the names say the same.

## The size of links

Lines are 4px apart, so two links on lines that touch cannot both be 44px high without covering each other.

- **One linked name** can be pressed in an area 44px high and at least 44px wide. The area reaches about 10px above the byline and
  a few pixels into the empty top of the next line. The lines do not move.
- **Several linked names, or a link on the next line:** each link gets at least 24px, the WCAG 2.2 AA size. The 44px area is left
  out, because it would cover the other link.
- **Buttons** keep their 44px.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `byline.test.tsx`.

| What                                                                               | How                                    |
| ---------------------------------------------------------------------------------- | -------------------------------------- |
| Names are joined by commas and "and", and both words can be replaced or left out   | Text                                   |
| Missing names, date and lines leave nothing behind                                 | Elements and height                    |
| One linked name can be pressed 44px high, also when it is a `TextLink`             | The element found at each half pixel   |
| Links on lines that touch are each at least 24px high to press                     | The element found at each half pixel   |
| Links are always underlined, with a thicker line on hover, also with focus         | Measured                               |
| Tab goes through the names in order, and focus has a 3px outline                   | Real key presses                       |
| On a block, words, links and focus are dark, also in dark theme                    | Measured                               |
| Avatars add nothing for a screen reader, and one linked name stays 44px high         | Accessible role, and measured          |
| Long names wrap with text twice as large                                           | Measured in a 288px space              |
| The server's HTML is complete, and React keeps it                                  | Server HTML, then hydrated             |
| Every story passes the axe rules, including text contrast                          | Storybook's accessibility check        |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- High contrast mode. The byline has no colours or shapes of its own that could disappear there.
- Languages written from right to left.

## Known limits

- The outline of a focused link has no gap, like a link in a sentence. It can touch the comma right after it.
- Keep at least 10px between the byline and a link above it, or their areas can overlap.
- In Safari on a Mac, Tab skips links unless the reader holds Option or has changed the setting. This is how Safari works.

## To check with VoiceOver

Open the With Links story in Safari and press Command and F5.

1. Read with Control, Option and Right arrow. It should say "By", then "Ines Calloway, link", "and", and "Marc Oyelaran, link".
2. Go on to the date. It should say "18 December 2026".
3. Press Control, Option and U, and choose Links. Both names should be there, without "By" or a comma.
4. Open Several Authors. The names should be read in one go, as a sentence.
5. Open Other Language. A Spanish voice should read it, if one is installed.
