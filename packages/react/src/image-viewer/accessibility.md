# ImageViewer: accessibility

Last checked on 30 December 2026. It is made from a Dialog, so what is true for `../dialog/accessibility.md` is true here too.

## What a screen reader gets

On the page:

1. The picture with its description, as without a viewer.
2. A button called "Look closer", followed by the same description, so that every button has another name.

In the viewer:

1. A modal dialog with `label` as its name, and focus on a heading with the same words, which cannot be seen.
2. "Close", "Zoom out" and "Zoom in". A zoom button that cannot go further is dimmed.
3. A figure with the picture, its description, caption and credit.
4. "Previous picture" and "Next picture", and the count, such as "2 of 5". With one picture they are not there.
5. After a move, the count and the description of the new picture, such as "2 of 5. A stone stair". Without a description, the
   caption takes its place.

## Every gesture has another way

| Gesture                          | With single presses                                       | With the keyboard            |
| -------------------------------- | --------------------------------------------------------- | ---------------------------- |
| Pinch, double click, Ctrl + wheel | Zoom in and Zoom out                                      | The same buttons             |
| Drag a zoomed picture            | Press a spot, and it comes to the middle                  | The four arrow keys          |
| Push a picture aside             | Previous and Next                                         | Left and right arrow keys    |

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `image-viewer.test.tsx` and the files beside it.

| What                                                                                          | How                                            |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Every picture keeps its description, and every button has its own name                        | Accessible role and name                       |
| The button, the picture and Enter open it at that picture, and focus goes back to the button  | Focus, mouse and real key presses              |
| The arrow keys change a whole picture, and move around a zoomed one without changing it       | Real key presses, then measured                |
| Left and right are right in both directions of reading                                        | Real key presses                               |
| At the ends, an arrow keeps its focus and does nothing                                        | Real key presses                               |
| The live words after a move                                                                   | Text in the live region                        |
| Pictures come in the order of the page, without missing and hidden ones                       | Counted                                        |
| The whole picture shows first, uncropped                                                      | Measured with three shapes                     |
| Zoom around the middle, a double click, the pointer and two fingers                           | Measured. Fingers in Chromium only             |
| A press brings its spot to the middle, and a drag does not count as a press                   | Real mouse                                     |
| The browser does not zoom the page at the same time                                           | Events                                         |
| A zoomed picture can be reached with Tab, has a name, and its focus shows                     | Real key presses, computed style               |
| A file that loads slowly, a larger file that is missing, and a picture that is missing        | Files that never come                          |
| Nothing is cut off at 320px, also with text twice as large, and at 320 by 256                 | Measured                                       |
| Every picture is in the HTML of the server, and the buttons wait for JavaScript               | Server HTML, then hydrated                     |
| Buttons are at least 44px, and nothing moves for people who ask for less motion               | Measured and simulated, in Chromium only       |
| Buttons, dimmed buttons and focus stay clear in high contrast mode                            | Simulated, in Chromium only                    |
| Every story passes the axe rules, with the viewers of Every State open                        | Storybook's accessibility check                |

Swipes, a pinch and a double tap were also tried once with Chromium's own touch input, on a phone's width.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone or tablet: how a pinch feels, the bars of the browser, and the space around a camera.
- A real trackpad. The test sends the events that Chrome, Firefox and Safari describe.
- Windows high contrast mode on a real Windows computer.
- Very large files, such as scans of 20,000px.

## Known limits

- A press on Zoom in or Zoom out is not announced. The dimmed button tells when it is the end.
- The description is read twice on the page: with the picture, and in the name of its button.
- The button covers 44px of a corner of the picture on the page. In the viewer nothing covers the picture.
- A pinch zooms the picture and not the page. Zoom of the browser itself, such as Ctrl and +, still works.
- A picture that shows twice at once, on the page and in the viewer, has its `id` twice. Leave ids out of pictures.

## To check with VoiceOver

Open the From A Carousel story in Safari and press Command and F5.

1. Move into the list. It should say the description of the first picture, and then "Look closer, Horses led around a market
   square, button".
2. Press Control, Option and Space. It should say that this is a dialog, and "Works in the show".
3. Move on with Control, Option and the right arrow. It should say "Close", "Zoom out, dimmed", "Zoom in", then the picture and its
   caption. It should never reach the page behind.
4. Press Next picture. It should say "2 of 4. A stone stair that turns out of sight." once.
5. Press Escape. It should go back to "Look closer, Horses led around a market square, button".
