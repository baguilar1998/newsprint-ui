# Skeleton: accessibility

Last checked on 28 December 2026.

## What a screen reader gets

1. A group says its `loadingText` once, politely, 300 milliseconds after it appears.
2. Nothing else. The skeletons, and the headings and lists around them in the group, are hidden and cannot be reached.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `skeleton.test.tsx` and the files beside it.

| What                                                                                 | How                             |
| ------------------------------------------------------------------------------------ | ------------------------------- |
| A skeleton is hidden, also without a group                                           | Attribute                       |
| The words come into a status that was already on the page                            | Compared before and after       |
| The words can be replaced                                                            | Text of the element             |
| Nothing in a group has a role or can get focus                                       | Role, and a call to `focus()`   |
| The words are in the HTML of the server, and are said again after React has started  | Server HTML, then hydrated      |
| Words and pictures take the same place as what comes after them                      | Measured                        |
| It stands still for people who ask for less motion                                   | Simulated, in Chromium only     |
| Every story passes the axe rules                                                     | Storybook's accessibility check |
| The lines and the edge of a picture show in high contrast mode                       | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and words, not that they are
  read out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- The grey is faint: the lines are about 1.6:1 against a white page. They hold a place and say nothing that a reader needs.
- The pulse goes on until loading ends, and has no Pause button. Only the setting for less motion stops it.
- Nothing is said when loading ends, because the library does not know what came. If that matters, change the words of a success
  Notice.
- `aria-busy` is not used. Few screen readers act on it, and those that do can hold back the words of the group.
- When HTML is streamed from the server, a group that React has not started yet has its words in the page, but they are not announced.

## To check with VoiceOver

Open the Long Wait story in Safari and press Command and F5.

1. Move to the button and press Control, Option and Space. It should say "Loading shows…" once.
2. Move on from the button while it loads. It should find those words, and no empty headings or lists.
3. After three seconds, move on again. It should find a list with three stories.
