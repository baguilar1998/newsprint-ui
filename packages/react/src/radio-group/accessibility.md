# Radio group: accessibility

Last checked on 25 December 2026.

## What the browser tells a screen reader

| Part     | How it is passed on                                                                              |
| -------- | ------------------------------------------------------------------------------------------------ |
| Question | The name of the group, from a real `<fieldset>` and `<legend>` with the role `radiogroup`        |
| Choice   | The name of each radio, from a real `<label>`, with its own hint as its description              |
| Chosen   | The browser's own radios say which one is chosen                                                 |
| Required | `aria-required` on the group, and `required` on each radio so that the browser can check the form |
| Wrong    | `aria-invalid` on the group, only while there is an error                                        |
| Error    | The description of the group, before its hint                                                    |
| Hint     | The description of the group                                                                     |

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `radio-group.test.tsx` and the files beside it.

| What                                                                          | How                              |
| ----------------------------------------------------------------------------- | -------------------------------- |
| Everything in the table above, and that there is nothing extra without a hint or error | Name, description and state |
| Tab enters the group once, at the chosen one. Arrow keys move and choose      | Keyboard                         |
| Focus is a 3px outline                                                        | Measured                         |
| Two groups without a name do not share a choice                               | State                            |
| Every row is at least 44px high                                               | Measured                         |
| Long words wrap, also with text twice as large                                | Measured in a 288px space        |
| Every story passes the axe rules, including text contrast                     | Storybook's accessibility check  |
| The chosen one has a thick ring in high contrast mode                         | Simulated, in Chromium only      |
| A tap leaves no hover look behind                                             | Simulated touch, in Chromium only |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- "Required" may be heard twice: once for the group and once for a choice.
- An error that appears later is not announced on its own. Move the focus to the first choice, and the group's error is read out
  with it.

## To check with VoiceOver

Open the With Error story in Safari and press Command and F5.

1. Press Tab. It should say "Sign it with", that it is required, "Choose a name to print", and then "My full name" and that it is
   the first of two.
2. Press the down arrow. It should say "My initials" and that it is chosen.
3. Open With Hints and move to Student. It should also say "€7, with a student card".
