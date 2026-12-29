# Questionnaire: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

1. A real `<form>`. With an `aria-label` it is also a landmark.
2. One group at a time, named by the count: "Question 2 of 5". The other questions are hidden from everyone.
3. In it, the question as the name of the field or the group of radios, with its hint, its error and "required".
4. The button Next, or Send after the last question, and then Back.
5. At the end, the result, which gets focus.

The line under the count is hidden, because the count says the same.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `questionnaire.test.tsx` and the files beside it.

| What                                                                               | How                                |
| ---------------------------------------------------------------------------------- | ---------------------------------- |
| The count names the group, and every word can be replaced                          | Accessible role and name           |
| Focus moves to the first answer, the chosen one, the first mistake and the result  | Focus, after real clicks and keys  |
| Focus is not taken from another part of the page when a result comes late          | Focus                              |
| Enter goes on from radios and text inputs, makes a new line in a text area, and only the last one sends | Real key presses |
| Enter that is held down and a double click do not skip a question                  | A repeated key event, and a real double click |
| A mistake is the description of its own field, which is marked as wrong            | Accessible description and state   |
| A mistake is in an alert when focus was already on that field                      | Role and words                     |
| Answers stay when the reader goes back, and are all in the form's data             | Form data                          |
| The top of a tall question is in view after a move                                 | Measured                           |
| All questions show in the server's HTML when JavaScript is late, and Send too      | Server HTML, then hydrated         |
| Nothing moves when the page starts                                                 | Measured before and after hydration |
| Long words stay in 288px with text twice as large, and the buttons are at least 44px high | Measured                    |
| Every story passes the axe rules, including text contrast                          | Storybook's accessibility check    |
| The line under the count stays visible in high contrast mode                       | Simulated, in Chromium only        |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and words, not that they are
  read out.
- A real phone. There, the keyboard may open by itself when the next question is a text input.
- Windows high contrast mode on a real Windows computer.

## Known limits

- Words or a picture above the first answer are not read out by themselves, because focus moves to the answer. Put what people need in
  the label or the hint.
- The Back button of the browser leaves the page. It does not go to the question before.
- When an answer adds or removes a question, the count changes without being read out. It is heard with the next question.
- The result and a question without any control get focus without an outline, because nothing can be done with them.
- Without `errorText`, errors are in the language of the browser, which may not be the language of the page.

## To check with VoiceOver

Open the After A Visit story in Safari and press Command and F5.

1. Press Tab. It should say "Question 1 of 3", "How was your visit?", that it is required, and the first answer.
2. Press Enter. It should say the error with the group or as an alert, and stay on the first answer.
3. Press Space and Enter. It should say "Question 2 of 3" and "Which work stayed with you?".
4. Press Tab twice and then Space to go back. "Good" should still be chosen.
5. Go to the end and press Send. It should read "Thank you".
