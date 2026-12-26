# Figure: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. A figure, with the caption and the credit as its name.
2. The picture, with the description you gave it.
3. The caption and the credit as text, with any links in them.

A figure whose picture is missing is hidden from everyone. Nothing is announced when it closes.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `figure.test.tsx`.

| What                                                                         | How                                   |
| ---------------------------------------------------------------------------- | ------------------------------------- |
| The caption and credit name the figure                                       | Role and accessible name              |
| A missing picture and its caption are hidden together, without an empty gap  | Role, and measured in a list          |
| Links in the caption are underlined, and show focus                          | Tab, and computed style               |
| A picture that is a link has one outline around all of it                    | Tab, and measured                     |
| At full width that outline stays inside the screen, in two colours           | Computed style                        |
| Long words wrap, also with text twice as large                               | Measured in a 288px space             |
| The text does not jump when a picture with `width` and `height` loads        | Measured before it loads              |
| Every story passes the axe rules, including text contrast                    | Storybook's accessibility check       |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone, and a slow connection.
- High contrast mode, and Windows.
- Languages written from right to left.

## Known limits

- Without JavaScript a missing picture cannot close its place. The browser then shows its own icon and the description.
- When JavaScript starts late, that icon can be seen until then.
- With several pictures in one figure, it closes only when all of them are missing.
- A film that does not load keeps its place. Only pictures close it.
- Some screen readers say the caption twice: as the name of the figure and as text.

## To check with VoiceOver

Open the Linked story in Safari and press Command and F5.

1. Press Control, Option and Right arrow to move in. It should say that this is a figure, with "One of the prints in Paper
   Weather."
2. Move on to the picture. It should say "Rain over a round hill. See the print." and that it is a link.
3. Move on to the caption. It should read the words, and say that "Paper Weather" is a link.
4. Open Missing Picture and press Lose the Picture. Move back up. There should be no figure and no caption.
5. Press the button again. The figure should be back.
