# Text input: accessibility

Last checked on 26 December 2026. Labels, hints and errors come from Field. See `field/accessibility.md` for those.

## What a screen reader gets from a date

1. The browser's own date field, with its label, hint and error.
2. A button called "Choose a date", or your own words, that opens a dialog with the same name.
3. A grid with the name of the month. Each column has the full name of its day, and each day its full date.
4. The chosen day as selected, today as the current date, and days that are not possible as not available.
5. The name of the new month after a month button, from a polite live region.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `text-input.test.tsx`, `date-input.test.tsx`,
`calendar-days.test.tsx` and the files beside them.

| What                                                                       | How                             |
| -------------------------------------------------------------------------- | ------------------------------- |
| Every type is at least 44px high, with the same edge                       | Measured for nine types         |
| The words are at least 16px, so iPhones do not zoom in                     | Computed size                   |
| Focus shows a 3px outline, around the whole box when there is a fixed character | Computed style             |
| A fixed character is not part of the name or the answer                    | Accessible name and value       |
| A click on the fixed character starts typing                               | Focus                           |
| A mistake is marked by a thicker line, not only by colour, and moves nothing | Computed style and position   |
| Every story passes the axe rules, including text contrast                  | Storybook's accessibility check |
| Focus and disabled are easy to tell apart in high contrast mode            | Simulated, in Chromium only     |

The calendar of a date:

| What                                                                                     | How                                    |
| ---------------------------------------------------------------------------------------- | -------------------------------------- |
| It is a named dialog with a grid, column names, one chosen day and today                 | Roles, names and attributes            |
| Focus starts on the chosen day, on today, or on the closest possible day                 | Focus                                  |
| Focus goes back to the button or the field after Escape and after choosing               | Focus                                  |
| Every key in the table on the docs page, also from right to left                         | Real key presses                       |
| Tab stays inside, in both directions                                                     | Real key presses                       |
| Escape closes the calendar and not the dialog around it                                  | Real key presses                       |
| Days that are not possible can be reached, have a line through them, and do nothing      | Focus, computed style and value        |
| The possible days are the same as in the browser's own check of `min`, `max` and `step`  | Compared for five sets of limits       |
| The browser's own calendar does not open beside ours after a click or a key              | The state of the input                 |
| Days are at least 44px high, and 44px wide where the page is wide enough                 | Measured                               |
| On a page 320px wide it fits, with every focus outline inside                            | Measured                               |
| With text twice as large it fits or scrolls, and the day in focus is in view             | Measured                               |
| It stays inside the window, also when there is no room above or below                    | Measured                               |
| It speaks the language of the page, with the first day of the week that belongs to it    | Names in six languages                 |
| A phone keeps its own calendar                                                           | Simulated touch, in Chromium only      |
| Chosen, current and impossible days look different in high contrast mode                 | Simulated, in Chromium only            |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone, with its own keyboard and its own pickers for dates and files.
- Windows high contrast mode on a real Windows computer.
- A site with JavaScript turned off, by a test that runs again. It was tried by hand once in the three browsers: the browser's own
  calendar is there.
- Browsers without CSS anchor positioning. The calendar should open in the middle of the window there.

## Known limits

- A fixed character is not read out. If people need to know about it, say so in the hint.
- The date in the field, the file button's words and the arrows of a number come from the browser. They look and sound different in
  each one, and follow the browser's language, not the page's.
- An empty date field in Safari shows today's date in pale grey. Its contrast is low, and Safari decides it.
- Firefox has a calendar button of its own in the field. Ours covers it, but Tab still stops there once. Enter on that stop opens
  Firefox's calendar, and Space opens ours.
- On a page 320px wide, a day is 38px wide and 44px high.
- A placeholder disappears while typing, so it cannot replace a label or a hint.

## To check with VoiceOver

Open the Before story in Safari and press Command and F5.

1. Move to the field. It should say "Username", its value and the hint, without "at".
2. Open Read Only. It should say that the text cannot be edited, or "read only".
3. Open Disabled. It should say "dimmed".
4. Open Limits, move to "Choose a date" and press Control, Option and Space. It should say that this is a dialog, then "Friday,
   18 December 2026" and "selected".
5. Press the arrow keys. It should say each date in full. The first days of December should be "dimmed".
6. Press Page Down. It should say the new date and "January 2027".
7. Press Escape. It should go back to "Choose a date, button".
