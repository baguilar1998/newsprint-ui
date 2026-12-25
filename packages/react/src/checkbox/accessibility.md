# Checkbox: accessibility

Last checked on 25 December 2026.

## What the browser tells a screen reader

| Part     | How it is passed on                                                                              |
| -------- | ------------------------------------------------------------------------------------------------ |
| Label    | The name of the checkbox, from a real `<label>`. The words of a link inside it are part of it    |
| Chosen   | The browser's own checkbox says whether it is ticked                                             |
| Required | The `required` attribute. The visible word is hidden from screen readers, so it is not read twice |
| Wrong    | `aria-invalid`, only while there is an error                                                     |
| Error    | The description, before the hint                                                                 |
| Hint     | The description                                                                                  |

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `checkbox.test.tsx` and the files beside it.

| What                                                                          | How                              |
| ----------------------------------------------------------------------------- | -------------------------------- |
| Everything in the table above, and that there is nothing extra without a hint or error | Name, description and state |
| Several in a `FieldGroup` get its question and error                          | Name and description of the group |
| Tab reaches it, Space ticks it, and focus is a 3px outline with a 3px gap     | Keyboard and measured            |
| A link in the label does not tick the box                                     | Click                            |
| The row is at least 44px high, and the box stays with the first line          | Measured, in both themes         |
| Long words wrap, also with text twice as large                                | Measured in a 288px space        |
| Every story passes the axe rules, including text contrast                     | Storybook's accessibility check  |
| The tick and the edge show in high contrast mode                              | Simulated, in Chromium only      |
| A tap leaves no hover look behind                                             | Simulated touch, in Chromium only |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- There is no mixed state, for a box that ticks a whole list. If you set `indeterminate` yourself, it is passed on but not
  drawn.
- An error that appears later is not announced on its own. Move the focus to the checkbox, and it is read out with it.

## To check with VoiceOver

Open the With Error story in Safari and press Command and F5.

1. Press Tab. It should say "I agree to the house rules", that it is an unticked checkbox, required and invalid, and then "Agree
   before you comment".
2. Press Control, Option and Space. It should say ticked, and the error should be gone.
3. Open Several In A Group and move to the first box. It should say "Topics" and "Choose as many as you like" once.
