# Tabs: accessibility

Last checked on 25 December 2026.

## What the browser tells a screen reader

| Part         | How it is passed on                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------- |
| Row of tabs  | The role `tablist`, with `label` as its name                                                      |
| Tab          | A real `<button>` with the role `tab`, its words, and `aria-selected`                             |
| Not available | The button's own `disabled`                                                                      |
| Panel        | The role `tabpanel`, with the words of its tab as its name                                        |
| Which panel  | `aria-controls` on the tab, only while that panel is on the page                                  |
| Closed panel | Nothing. It has `hidden="until-found"`, and `aria-hidden` because Chromium still passes on its name |

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `tabs.test.tsx` and the files beside it.

| What                                                                                       | How                                    |
| ------------------------------------------------------------------------------------------ | -------------------------------------- |
| Everything in the table above, also with your own ids and with spaces in a value           | Name, state and attributes             |
| Arrow keys, Home and End, going round, skipping a tab that is not available, right to left | Keyboard                               |
| Tab goes from the chosen tab into its panel, past closed panels, and back                  | Keyboard                               |
| Arrow keys with Alt, Control, Command or Shift are left to the browser                     | Events                                 |
| The arrow keys work after a click, also where a click gives no focus                       | Focus                                  |
| A panel takes the focus only while there is nothing to focus inside                        | Keyboard and attributes                |
| Focus is a 3px outline                                                                     | Measured                               |
| A link to a closed panel, or into one, opens it, also in tabs inside tabs                  | Real links                             |
| Finding words in a closed panel opens it                                                   | The browser's `beforematch` event only |
| The server's HTML shows the chosen panel, and React keeps it                               | Server HTML, then hydrated             |
| All panels show and the row is gone when JavaScript is off                                 | Server HTML in a frame without scripts |
| Rows are 44px high, and long words wrap, also with text twice as large                     | Measured in a 288px space              |
| Every story passes the axe rules, including text contrast                                  | Storybook's accessibility check        |
| The chosen tab has a line, and a disabled one looks different, in high contrast mode       | Simulated, in Chromium only            |
| A tap leaves no hover line behind                                                          | Simulated touch, in Chromium only      |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is read
  out.
- **The browser's own search.** Tests cannot open it. The steps are below.
- A real phone, and a real Windows computer in high contrast mode.

## Known limits

- Safari may open the right tab after a search, but not scroll to the words (WebKit bug 304174).
- Older browsers than Chrome 102, Firefox 148 and Safari 26.2 do not search in closed panels.
- If your own state takes time to change after a search or a link, both panels show until then. Change it at once.
- In Safari on a Mac, Tab skips tabs and links unless the reader holds Option or has turned on Tab for all items. This is the same
  on every site.
- The panel's name follows your own `id` on a tab only after JavaScript has loaded.

## To check the browser's search

Open the A Link To A Closed Panel story by itself, in Chrome, Firefox and Safari.

1. Press Command and F, and search for "from memory". The Press tab should open, with the words marked.
2. Choose Works, and press the link "interviews". Press should open again.

## To check with VoiceOver

Open the Basic story in Safari and press Command and F5.

1. Press Option and Tab. It should say "Works", that it is selected, that it is a tab and the first of three, and "Ana Ferreira".
2. Press the right arrow. It should say "Shows" and that it is selected.
3. Press Option and Tab. It should say "Shows" and that it is a tab panel. Then press Control, Option and the right arrow to hear its words.
4. Go on with Control, Option and the right arrow. It should not say the words of a closed panel.
5. Open the Disabled story and move over Book with Control, Option and the arrows. It should say that it is dimmed.
