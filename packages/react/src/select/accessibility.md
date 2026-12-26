# Select: accessibility

Last checked on 26 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `select.test.tsx` and the file beside it, and in
`field.test.tsx`.

| What                                                                                   | How                                 |
| -------------------------------------------------------------------------------------- | ----------------------------------- |
| It is the browser's own select, with the name from its label                           | Role and accessible name            |
| In a Field, the error and the hint are its description, and it is required and invalid | Accessible description and states   |
| Typing the first letter chooses                                                        | Keyboard                            |
| The keyboard skips it when it is disabled                                              | Keyboard                            |
| The arrow is hidden from screen readers and lets clicks through                        | Attribute, and the element under it |
| Both looks are at least 44px high, with a 3px outline on focus                         | Measured                            |
| A first choice that cannot be chosen does not make it look disabled                    | Computed styles                     |
| Every story passes the axe rules, including text contrast                              | Storybook's accessibility check     |
| The open list: choices are 44px high, the chosen one is filled, focus has a 3px outline | Measured, in Chromium and WebKit    |
| The mouse and the keyboard open it and choose                                          | Real clicks and keys, in Chromium and WebKit |
| A phone keeps its own picker                                                           | Simulated touch, in Chromium only   |
| The chosen option stands out in high contrast mode                                     | Simulated, in Chromium only         |
| Edge, arrow, error and disabled state show in high contrast mode                       | Simulated, in Chromium only         |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is
  read out.
- A real phone, with its own picker.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- In Firefox, on phones and in older browsers, the list that opens is drawn by the browser or the phone, so its look and contrast
  are not ours.
- Safari draws the name of a group smaller and paler than the choices. CSS cannot change that much.
- A long choice is cut off with three dots in the closed select, or takes a second line in Chromium. The open list shows all of it.
- In Safari on a Mac, Tab may skip selects unless the reader has turned on Tab for all items.

## To check with VoiceOver

Open the Basic story in Safari and press Command and F5.

1. Move to the select with Control, Option and the right arrow. It should say "Choose a section", "Section" and "required",
   and that it is a pop-up button.
2. Press Control, Option and Space, choose Books with the arrows and press Enter. It should say "Books".
3. In the Every State story, move to the select with an error. It should also say "invalid" and "Choose a section."
