# Tag list: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `tag-list.test.tsx`.

| What                                                                      | How                             |
| ------------------------------------------------------------------------- | ------------------------------- |
| It is a list with a name, and empty places are left out of the count      | Accessible role and name        |
| Tab goes through links and buttons in the order they are read             | Real key presses                |
| Each link is at least 44px high and wide, even with one letter            | Measured                        |
| Tags wrap, and a very long word breaks, also with text twice as large     | Measured in 160px and 288px     |
| Every story passes the axe rules, including text contrast                 | Storybook's accessibility check |

What links and buttons do inside it is tested with Text link and Button.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- High contrast mode, for the list itself. It has no colours or lines of its own.
- Languages written from right to left.

## Known limits

- The list has no name unless you give it one, with `aria-label` or `aria-labelledby`.
- Safari does not call a list without bullets a list. `role="list"` is there to change that, but nobody has heard it yet.

## To check with VoiceOver

Open the Topics story in Safari and press Command and F5.

1. Move to the list with Control, Option and Right arrow. It should say "Topics, list, 4 items".
2. Move on. It should say "Hokusai, link", and then the other three.
3. Open the Filters story, move to Quilts and press Control, Option and Space. It should say that Quilts is selected, or pressed.
