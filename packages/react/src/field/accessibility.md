# Field: accessibility

Last checked on 25 December 2026. This covers Field, FieldGroup and `useFieldControl()`.

## What a screen reader gets

For a required field with a hint and an error, the browser passes on:

1. The label, as the name. The word "Required" beside it is left out, because the control says it.
2. That the field is required and wrong.
3. The error, then the hint, as the description.

A group passes on its question as the name, then its error and hint. A fieldset cannot say that it is required, so there the word
"Required" is part of the name.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `field.test.tsx` and the file beside it.

| What                                                                                  | How                                        |
| ------------------------------------------------------------------------------------- | ------------------------------------------ |
| Text input, text area and select get the label, error, hint, required and wrong       | Accessible name, description and state     |
| Nothing extra is said when nothing is wrong                                           | Attributes                                 |
| A click on the label moves to the control                                             | Focus                                      |
| A hidden label is still the name                                                      | Accessible name                            |
| An error that comes and goes stays tied to the control                                | Description, while typing                  |
| The error example moves to the field after sending                                    | Focus                                      |
| The label works in server HTML, and React keeps it                                    | Server HTML, then hydrated                 |
| Long words wrap, also with text twice as large                                        | Measured in a 288px space                  |
| Every story passes the axe rules, including text contrast                             | Storybook's accessibility check            |
| A mistake shows by a thicker edge and an icon in high contrast mode                   | Simulated, in Chromium only                |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- An error is not announced by itself when it appears, so it does not interrupt someone who is typing. After sending, move focus to
  the first field that is wrong. Its label and error are then read out together.
- Browsers show their own messages for `required` and for types such as email. Put `noValidate` on the form when you show your own
  errors.
- Some screen readers say the hint again each time someone returns to the field. Keep hints short.

## To check with VoiceOver

Open the Error After Sending story in Safari and press Command and F5.

1. Move to the field. It should say "Your email", that it is required, and what is in it.
2. Press Subscribe. Focus should move to the field, and it should say the label, that it is wrong, and "Write an email, such as
   ines@example.com."
3. Open Hidden Labels and move to the first field. It should say "Link 1" and the group "Links" with its hint.
