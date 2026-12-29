# Poll: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

1. A group of radio buttons with the question as its name, and the hint after it.
2. The button "Vote". While the vote is sent, it says "Sending…".
3. After the vote, focus goes to the group, so its question is said again. Then the results are read once, when the reader pauses.
4. The results as a list. Each item has the answer, "Your vote" when it is theirs, and the percentage. Then the number of votes.
5. If the vote was not sent, that is read out at once.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `poll.test.tsx` and the files beside it.

| What                                                                               | How                             |
| ---------------------------------------------------------------------------------- | ------------------------------- |
| The question and the hint belong to the group, before and after the vote           | Accessible role, name and words |
| Voting with the keyboard only, and its focus shows                                 | Real key presses                |
| Focus goes to the question, or stays where the reader went while the vote was sent | Real key presses and clicks     |
| The results come into a polite region that was already on the page                 | Compared before and after       |
| New counts change words and add nothing, so they are not read out                  | Compared before and after       |
| A vote is sent once, and can be sent again after an error                          | Real key presses and clicks     |
| Every word can be replaced                                                         | Text and accessible name        |
| It is a form with a `POST` in the HTML of the server, and keeps an early answer    | Server HTML, then hydrated      |
| A vote with short answers moves the page 1px at most                               | Measured                        |
| Every bar is at least 3:1 on the page and on every block, light and dark           | Calculated from the colours     |
| Long words stay in 288px with text twice as large                                  | Measured                        |
| Answers and buttons are at least 44px                                              | Measured, in Chromium only      |
| The bars and the line under them show in high contrast mode                        | Simulated, in Chromium only     |
| Every story passes the axe rules, including text contrast                          | Storybook's accessibility check |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and words, not that they are
  read out.
- A real phone.
- Windows high contrast mode on a real Windows computer.

## Known limits

- When nobody chose an answer, the browser's own message asks for one. Its words follow the language of the browser, not of the page.
- `aria-relevant="additions"` keeps new counts quiet. A screen reader that does not know it can read them out.
- An answer that needs more lines beside its percentage than beside its radio, or with "Your vote" on a line of its own, makes the
  results a little higher than the question.
- "<1%" may be read as "less than 1%" or as "1%". This is different in each screen reader.
- In high contrast mode all bars have the same colour. "Your vote" says which one is the reader's.

## To check with VoiceOver

Open the Start story in Safari and press Command and F5.

1. Move to the first answer with Control, Option and Right arrow. It should say the question and "radio button, 1 of 3".
2. Choose it with Control, Option and Space. Then move to Vote and press it the same way.
3. It should say the question, and then the three answers with their percentages and "1,205 votes", once.
4. Move on. It should find a list with three items, and "Your vote" in the first.
5. Open the Fails story and vote. It should say "Your vote was not sent. Please try again."
