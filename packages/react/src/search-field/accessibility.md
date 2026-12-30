# Search field: accessibility

Last checked on 30 December 2026. The label, the hint and the error come from Field. See `../field/accessibility.md` for those.

## What a screen reader gets

1. A combobox with the name of its label, and whether its list is open. Without suggestions, a search box.
2. The number of suggestions, or that there are none, one second after the last letter. When an answer is slow, "Searching…".
3. The active suggestion after an arrow key: its words, its second line and its place in the list, such as "Under the Wave Woodcut,
   3 of 5".
4. A button called "Clear", only while there are words in the box, and a button called "Search".

## How it is built, and why

- **Focus stays in the box.** `aria-activedescendant` names the active suggestion, so that people can go on typing at any time. This is
  the "list autocomplete with manual selection" of the ARIA Authoring Practices.
- **A suggestion that is a page is an `<a href>` with `role="option"`.** A link inside an option does not work: screen readers read an
  option as plain text, and the link in it is lost. When the link is the option, there is nothing inside it to lose. ARIA in HTML
  allows this role on a link, and a click with a key, a middle click and the browser's own menu for links still work. The price is
  that a screen reader says "option" and not "link", so the second line should say what it is.
- **The box is `type="text"`, not `type="search"`.** ARIA in HTML does not allow `role="combobox"` on a search input. It also means
  that the browser has no clear button of its own beside ours, and no Escape of its own.
- **The list is named by its number of suggestions**, so there is no other word to translate.
- **"No suggestions" and "Searching…" are not a list.** `aria-expanded` stays false, because there is nothing to choose. The words
  that show are hidden from screen readers, which hear them from the live region.
- **Past the last suggestion, the arrows come back to the box.** Then Enter sends the typed words again.
- **An active suggestion is forgotten when another one takes its place**, such as after a slow answer, so Enter never opens something
  that the reader did not hear.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `search-field.test.tsx` and the files beside it.

| What                                                                                    | How                                     |
| --------------------------------------------------------------------------------------- | --------------------------------------- |
| The roles, names, states and ids of the box, the list and its options                   | Roles, names and attributes             |
| Every key in the table on the docs page                                                 | Real key presses                        |
| Enter sends the typed words, unless a suggestion is active                              | Real key presses, and the form's data   |
| Nothing is active until someone presses an arrow                                        | Attributes                              |
| Enter, the arrows and Escape do nothing during a composition                            | Events made by the test                 |
| Escape closes the list and not the Dialog or Drawer around it                           | Real key presses                        |
| Focus stays in the box after a click on a suggestion and on Clear                       | Focus                                   |
| Tab goes to the next button, also when the list is long and scrolls                     | Real key presses                        |
| Five letters give one message, not five                                                 | Changes of the live region              |
| "Searching…" does not show for a fast answer                                            | Time                                    |
| The active suggestion is in view, and differs by its fill and a line                    | Measured, and computed style            |
| The list is not cut off by a dialog or a header                                         | What is on top at its last row          |
| It is under the box and as wide, in both directions of reading, and follows a scroll    | Measured                                |
| The same without anchor positioning, and outside a dialog without popovers              | With those features taken away          |
| It ends above the keyboard of a phone, or goes above the box                            | With a pretended keyboard               |
| At 320px with text twice as large, nothing sticks out                                   | Measured                                |
| Every row and button is at least 44px                                                   | Measured                                |
| Without JavaScript it sends the words with a normal address                             | A page that cannot run scripts          |
| Every story passes the axe rules, with open lists                                       | Storybook's accessibility check         |
| A tap on a suggestion chooses it and keeps focus in the box                             | Simulated touch, in Chromium only       |
| Edge, active row and focus are visible in high contrast mode                            | Simulated, in Chromium only             |

Tried by hand once, on the docs page: the `Link` of React Router, a click with Command in the three browsers, and Enter with Command in
Chromium and Firefox, which open a new tab. A composition made by
the browser itself, in Chromium, where our code left Enter and the arrows alone.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone and its keyboard.
- Real writing in Japanese, Chinese or Korean, most of all in Safari.
- The `Link` of Next.js, and the `Form` of Next.js or React Router.
- Windows high contrast mode on a real Windows computer.

## Known limits

- In Safari, Command and Enter on a suggestion opens the page in the same tab. A click with Command opens a new one.
- On an iPhone, "Done" on the keyboard takes focus away, and that closes the list. A tap on the box opens it again.
- In a browser without popovers, such as Safari before 17, a dialog cuts the list off. The reader can scroll the dialog, and Enter
  still searches.
- When a new list has the same number of suggestions as the last one, the number is not read out again.

## To check with VoiceOver

Open the Suggestions story in Safari, empty the box and press Command and F5.

1. Move to the box. It should say "Search the collection" and that it is a combo box or a search with a list.
2. Type "ho" and wait. After a second it should say "4 suggestions", once.
3. Press the down arrow. It should say "Katsushika Hokusai Artist, 1760 to 1849" and that it is the first of 4.
4. Press the down arrow four more times. It should go back to the box.
5. Press Escape. It should say that the list is closed, or nothing. "ho" should still be there.
6. Type "zebra" after it. It should say "No suggestions".
7. Press Tab. It should say "Clear, button", then "Search, button".
