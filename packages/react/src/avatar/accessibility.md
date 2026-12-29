# Avatar: accessibility

Last checked on 29 December 2026.

## What a screen reader gets

- **By default, nothing.** The name is printed beside the picture, so saying it again would only slow people down. The `alt` of the
  picture is not read either, also when it is filled in by mistake.
- **With `alone`,** one image with the name. The initials and the `alt` are not read.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `avatar.test.tsx` and the files beside it, and for the
byline in `byline.test.tsx`.

| What                                                                          | How                               |
| ----------------------------------------------------------------------------- | --------------------------------- |
| It is hidden by default, and has the name once with `alone`                   | Accessible role and name          |
| A link with only an Avatar has the name, and one with both has it once        | Accessible role and name          |
| A small one in a link is 44px to press                                        | Measured                          |
| Focus on such a link has a 3px outline                                        | A real key press                  |
| The initials show in the HTML of the server, and when the picture fails       | Server HTML, then hydrated        |
| The widest two letters fit in every size, also with text twice as large       | Measured                          |
| Initials of names in ten kinds of script                                      | Text                              |
| Initials are dark on white on a block, also in dark theme                     | Measured                          |
| Every story passes the axe rules, including text contrast                     | Storybook's accessibility check   |
| The edge, the initials and focus show in high contrast mode                   | Simulated, in Chromium only       |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and names, not that they are
  read out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Whether people who read each script like its initials. Only the letters were compared.

## Known limits

- Nothing warns you when `alone` is missing in a link. The link then has no name, which axe reports as `link-name`.
- If a picture cannot load and JavaScript never starts, Firefox draws a thin edge and Safari a small sign over the initials.
- Until JavaScript starts, the initials show through a drawing with a transparent background.
- When the background of a picture has the colour of the block it is on, its edge cannot be seen.

## To check with VoiceOver

Open the Alone story in Safari and press Command and F5.

1. Move through it with Control, Option and Right arrow. It should say "Ines Calloway" and "link" once for each picture.
2. Open In A Byline. It should say "By", "Ines Calloway, link" and the date, and nothing for the picture.
3. Open Comment. It should say "Ruth Abara" once, and not "R A".
