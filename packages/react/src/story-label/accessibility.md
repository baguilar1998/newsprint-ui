# Story label: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

The name, as plain text or as the link inside it. The square is hidden, so nothing is read out for the colour. The label has no role
and adds no words of its own.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `story-label.test.tsx` and the files beside it.

| What                                                                        | How                             |
| --------------------------------------------------------------------------- | ------------------------------- |
| The square is hidden from screen readers and adds no text                   | Read from the page              |
| A label without a name shows nothing                                        | Read from the page              |
| Tab reaches a link inside, Enter follows it, and its name is only the word  | Real key presses                |
| Focus has a 3px outline, in the block's colour on a block                   | Measured after a key press      |
| A plain link is underlined, so colour is never the only sign                | Measured                        |
| A standalone link inside is at least 44px high and wide                     | Measured                        |
| No line ends between the square and the name                                | Measured at 71 widths           |
| Long words wrap with text twice as large                                    | Measured in a 288px space       |
| From right to left, the square is on the right                              | Measured                        |
| Every story passes the axe rules, including text contrast                   | Storybook's accessibility check |
| In high contrast mode there is no square and no gap                         | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Paper: the square asks the browser to print its colour, but nobody has printed it.

## Known limits

- A plain link in a line is as high as the line, not 44px. WCAG allows this for links in text.
- The label cannot tell that it stands alone. Someone who puts a plain link in a label above a headline gets a low target. Use a
  standalone `TextLink` there.
- The square is under 3:1 against a white page, so some people will not see it. That is why the name is always printed.

## To check with VoiceOver

Open the In A Line story in Safari and press Command and F5.

1. Move through the line with Control, Option and Right arrow. It should say "link, Textiles", then ", by Tomas Adeyemi".
2. Nothing should be said for the square: no "image", no colour and no empty stop.
3. Press Control, Option and U, and choose Links. The link should be called "Textiles".
4. Open the Basic story. It should say only "Printmaking".
5. Open the On A Block story. It should say the headline, and then "Opinion, by Ruth Abara".
