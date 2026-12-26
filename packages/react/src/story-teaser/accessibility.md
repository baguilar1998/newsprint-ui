# Story teaser: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. An article.
2. The picture, only when its `alt` has words.
3. The headline, as a heading of the chosen level with one link inside.
4. The summary, the details, and anything extra.

The link also covers the picture for a mouse or a finger. Nothing about that is read out, and it adds no second link.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `story-teaser.test.tsx`.

| What                                                                                    | How                              |
| --------------------------------------------------------------------------------------- | -------------------------------- |
| The headline is a heading of the right level, and the level never changes its size      | Accessible role and level        |
| The picture opens the story in every variant, with one link and one tab stop            | Measured, and real key presses   |
| Links, words and buttons beside it are not covered                                      | Measured, and a real click       |
| The mouse on the picture underlines the headline                                        | A real mouse move                |
| Focus has a 3px outline, in the colour of the page or the block, and nothing cuts it off | A real key press, and measured   |
| A missing picture leaves no gap, also when it is added later                            | Measured                         |
| Nothing empty is left when there is only a headline                                     | HTML                             |
| Long words wrap, also with text twice as large                                          | Measured in a 288px space        |
| The server's HTML is complete, and the picture can be pressed before JavaScript starts  | Server HTML, then hydrated       |
| Every story passes the axe rules, including text contrast                               | Storybook's accessibility check  |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode.
- Voice control.
- Languages written from right to left.

## Known limits

- Without JavaScript, the place of a picture that did not load stays open.
- The link lies over the picture. A right click there opens the menu of the link, not of the image.
- In a lead or an opinion with a picture, the empty parts of the block also open the story.
- The component cannot see the rest of the page, so it does not warn about a skipped heading level.
- If several teasers have the same Save button, each needs its own `aria-label`.

## To check with VoiceOver

Open the Lead story in Safari and press Command and F5.

1. Press Control, Option, Command and H. It should say "The blue that came from Berlin", "heading level 2" and "link".
2. Move on with Control, Option and Right arrow. It should read the summary, then the details with the link "Ines Calloway".
3. Move back past the headline. It should not stop at the picture, because its `alt` is empty.
4. Open With A Button and move to the button. It should say "Save The mill by the river, toggle button".
5. Open Together, Pages, Front Page and move through the headings. The levels should go down one at a time.
