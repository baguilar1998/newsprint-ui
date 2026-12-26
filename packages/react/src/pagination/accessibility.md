# Pagination: accessibility

Last checked on 26 December 2026.

## What a screen reader gets

1. A navigation area with a name: "Pages", or your own `label`.
2. A list of the arrows and the numbers that show. The dots are left out.
3. Each number as "Page 3", and each arrow as "Previous page" or "Next page".
4. This page, marked as the current page. It is still a link or a button.

On the first and the last page, one arrow leads nowhere. Between links, it is left out. Between buttons, it is there and marked as not
available.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `pagination.test.tsx` and the files beside it.

| What                                                                                 | How                                       |
| ------------------------------------------------------------------------------------ | ----------------------------------------- |
| It is a named area with a list, and only one page is the current one                 | Roles, names and attributes               |
| Each name has the number that shows, and no link has a second name                   | Names and attributes                      |
| The dots, and an arrow without a link, are hidden from screen readers                | Attributes                                |
| Tab goes through the links in order, and Enter follows one                           | Real key presses                          |
| Focus has a 3px outline with a 3px gap                                               | Measured after a key press                |
| Between buttons, focus stays on an arrow on the last page                            | Real key presses                          |
| Focus stays on a number when the numbers around it change                            | Real key presses                          |
| Every line under a number or an arrow is at the same height                          | Measured with the mouse on each           |
| Every number and arrow is at least 44px high and wide                                | Measured, also in a 288px space           |
| The arrows stay in the same place from page to page                                  | Measured at 288px and 460px               |
| In a 288px space it is one row, up to 999 pages                                      | Measured                                  |
| What is hidden on a phone has no role or name there                                  | Roles in a 288px space                    |
| Nothing sticks out with text twice as large                                          | Measured from 160px to 900px wide         |
| The order and the arrows turn from right to left                                     | Measured                                  |
| It is complete in server HTML, and React keeps it                                    | Server HTML, then hydrated                |
| This page, focus and an arrow that leads nowhere show in high contrast mode          | Simulated, in Chromium only               |
| Every story passes the axe rules, including text contrast                            | Storybook's accessibility check           |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- Speech control, such as Voice Control on a Mac.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- The `Link` of Next.js and React Router. The tests use a small link component of their own.

## Known limits

- An arrow that leads nowhere has less contrast than text needs. WCAG allows this for controls that are not available.
- Between links, an arrow goes away on the last page. If your site opens pages without a full load, move focus to the heading of the
  list, or people with a keyboard lose their place there.
- With five pages in less than 308px, the dots stand for one page. All five numbers would not fit at 44px each.
- With 1,000 pages or more on a small phone, or with very large text, it can take more than one row.
- In browsers older than the end of 2023, the arrows do not turn from right to left.

## To check with VoiceOver

Open the Basic story in Safari and press Command and F5.

1. Press Control, Option and U, and use the arrow keys to find the landmarks. "Pages" should be there.
2. Go to it, and move with Control, Option and the right arrow. It should say a list with 7 items, without the dots.
3. Go on. It should say "Previous page, link", then "Page 1, link".
4. Go to page 5. It should say "current page", and "Page 5" only once.
5. Open In Place. Go to "Next page" and press it until the last page. It should say each new list of prints, and stay on the arrow.
