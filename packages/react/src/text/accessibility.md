# Text: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `text.test.tsx`.

| What                                                                  | How                             |
| --------------------------------------------------------------------- | ------------------------------- |
| It is a real paragraph                                                | The element                     |
| Soft text has the right colour in both themes, light and dark         | Measured                        |
| On a block of colour, soft text is as dark as the rest                | Measured                        |
| Lines are at most 640px wide, and grow with the reader's own text size | Measured                        |
| Long words break, also with text twice as large                       | Measured in a 288px space       |
| Every story passes the axe rules, including text contrast             | Storybook's accessibility check |
| Text contrast of every theme colour is at least 4.5:1                 | Calculated from the tokens      |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- High contrast mode.
- Languages written from right to left.

## Known limits

- Soft text is only a colour. A screen reader does not announce it, so the words must make sense without it.
- Soft text on a colour of your own may be too weak. Use `data-np-block`.
