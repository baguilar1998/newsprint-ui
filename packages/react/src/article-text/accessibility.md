# ArticleText: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

Only what the HTML says: headings, paragraphs, lists, links, quotations, tables and code. ArticleText adds two plain `div`
elements, which are not announced. The aside comes first, then the text, in the same order on every screen.

A break (`<hr>`) is a separator. Its three squares are drawn with CSS and have no words.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `article-text.test.tsx` and the file beside it.

| What                                                                                 | How                                        |
| ------------------------------------------------------------------------------------ | ------------------------------------------ |
| Lines are at most 640px wide                                                         | Measured at 390 to 2400px                  |
| Links are underlined, and Tab shows a 3px outline, in both themes, light and dark    | Styles and focus                           |
| Notes, small lowered figures and code do not change the height of a line             | Measured                                   |
| Long words and addresses break at 320px with text twice as large                     | Measured, the page does not scroll sideways |
| Wide tables and long code scroll inside                                              | Measured                                   |
| The layout is mirrored for right to left                                             | Measured                                   |
| The words are complete without JavaScript                                            | Server HTML, then hydrated                 |
| Marked words show on the page and on a block of colour                               | Styles                                     |
| Every story passes the axe rules, including text contrast                            | Storybook's accessibility check            |
| The break shows in high contrast mode                                                | Simulated, in Chromium only                |

Also looked at once by hand in Chromium's own accessibility tree: a table keeps its caption, rows, headers and cells, although CSS makes
it scroll.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- Whether Safari and Firefox still pass on a table as a table when it scrolls. Step 3 below checks this in Safari.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Anyone who reads Arabic or Hebrew. Only the layout was looked at.

## Known limits

- It cannot repair the HTML that it is given: skipped heading levels, pictures without `alt`, or links that say "here".
- Safari does not let the keyboard scroll a wide table or long code without `tabindex="0"` on it.
- A link inside a sentence is as high as its line, not 44px. WCAG allows this for links in text.
- `<strong>`, `<em>` and `<mark>` are usually not announced. The words must make sense without them.

## To check with VoiceOver

Open the Every Element story in Safari and press Command and F5.

1. Read from the top with Control, Option and Right arrow. The byline should come first, then the text.
2. Press Control, Option and U, and choose Headings. They should be in order, with their levels.
3. Move into the table. It should say "table", with its caption and the number of rows and columns.
4. Move to the break after the quotation. It should say "separator" or a similar word, once.
5. Move to the code with Tab. The arrow keys should scroll it sideways.
