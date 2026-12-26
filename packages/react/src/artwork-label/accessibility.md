# Artwork label: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. The description of the picture. If the picture is in a link or button, this is its name.
2. The title, as a heading. The level is 1 unless the page says otherwise.
3. The artist, the details, the text and the buttons, in the order they are shown.

The section has no name, so it is not in the list of regions. The heading is the way to find it.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `artwork-label.test.tsx`.

| What                                                                                   | How                             |
| -------------------------------------------------------------------------------------- | ------------------------------- |
| The title is a heading of the level it was given, and always the same size             | Accessible role and level       |
| Words in another language keep their `lang`                                            | Attribute                       |
| Nothing empty is there when the artist, text, picture or buttons are left out          | Elements and measured           |
| A picture that does not load is hidden, also when it failed before React started       | Hidden, and measured            |
| A link or button around the picture works, shows focus, and is at least 44px           | Real key presses, measured      |
| The artist's link can be touched 44px high and wide, also with a very short name       | The element at each point       |
| Hover and focus together show a thicker line and the outline                           | Measured                        |
| Long words wrap with text twice as large                                               | Measured in a 288px space       |
| The server's HTML has the picture and every word                                       | Server HTML, then hydrated      |
| Every story passes the axe rules, including text contrast                              | Storybook's accessibility check |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode. The wall and the label have the same colour there, and only space separates them.
- Real Arabic or Hebrew pages. There is one story from right to left, looked at in Chromium.

## Known limits

- When a picture does not load, its description goes with it. Without JavaScript, the browser shows the description instead.
- If a very tall picture is a link, the focus outline goes around its whole place on the wall, not only the picture.

## To check with VoiceOver

Open the Basic story in Safari and press Command and F5.

1. Move through it with Control, Option and Right arrow. It should first describe the poster, and say "image".
2. Then it should say "Aristide Bruant, at His Cabaret, heading level 1", and "Henri de Toulouse-Lautrec, link".
3. Open the Picture As A Button story. It should say "View Apples larger, button".
4. Open the Title In Another Language story. It should say "Les Pommes" in a French voice, if one is installed.
5. Open the Missing Picture story. It should start with the title, and say nothing about a picture.
