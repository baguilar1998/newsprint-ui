# Spinner: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

1. The `loadingText` once, politely, 300 milliseconds after the spinner appears.
2. Nothing else. The shapes and the words on the page are hidden from it, so the words are not read twice.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `spinner.test.tsx` and the files beside it.

| What                                                                                | How                             |
| ----------------------------------------------------------------------------------- | ------------------------------- |
| The words come into a status that was already on the page                           | Compared before and after       |
| A wait shorter than 300 milliseconds puts nothing in the status                     | Watched for changes             |
| The words can be replaced                                                           | Text of the element             |
| The words are in the HTML of the server, and are said again after React has started | Server HTML, then hydrated      |
| Long words stay inside a place of 120px                                             | Measured                        |
| The shapes grow with the text                                                       | Measured                        |
| It stands still for people who ask for less motion, and hidden words show           | Simulated, in Chromium only     |
| Every story passes the axe rules                                                    | Storybook's accessibility check |
| All shapes show in high contrast mode                                               | Simulated, in Chromium only     |

Looked at by eye, frame by frame: nothing jumps where the movement starts again, and no part of it changes between light and dark more
than once a second.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and words, not that they are
  read out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- How calm it feels to people who are sensitive to movement.

## Known limits

- It moves until loading ends, and has no Pause button, the same as the Skeleton. WCAG 2.2.2 allows this when the wait is all there is
  to do, or shorter than five seconds. For a longer wait beside other content, the page has to offer a way to stop it, such as Cancel.
- The palest shape is about 1.6:1 against a white page. The ink shapes are 17.9:1, and the words say the same as the picture.
- In a theme with a pale block colour, such as Bevy, the bright shape is faint too. Set `block` to give it a colour.
- Nothing is said when loading ends, because the library does not know what came.
- When HTML is streamed from the server, a spinner that React has not started yet has its words in the page, but they are not announced.

## To check with VoiceOver

Open the Long Wait story in Safari and press Command and F5.

1. Move to the button and press Control, Option and Space. It should say "Searching the archive…" once.
2. Move on from the button while it waits. It should find those words once, and no picture.
3. Open the Short Wait story and do the same. It should not say that it is searching.
