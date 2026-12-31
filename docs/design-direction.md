# Newsprint UI design direction: the wall, with a colour for each category

Approved by Brian on 25 December 2026, after comparing three directions.

**The idea:** a gallery wall. Big slab headlines, serif text to read, plain sans controls, and pictures hung at one height.
The page is black and white. A story or recipe can wear the colour of its category. Artworks never do.

**The mockup is `mockups/c-colour/`.** It adds one short stylesheet to `mockups/c-wall/`, which shows the same pages without
category colours. `a-band` and `b-column` were not chosen. To view them, run this from the repo root and open
<http://localhost:4321>:

```bash
python3 -m http.server 4321 --bind 127.0.0.1 --directory mockups
```

Where this file and the mockup differ, this file wins. The mockup is a picture of the design, not code to build on.

## Colour

### The page

| Name | Use | Light | Dark |
|---|---|---|---|
| Page | Background | `#ffffff` | `#121212` |
| Ink | Text, main button, selected option | `#171717` | `#f2f1ee` |
| Soft | Captions, dates, labels in a list | `#5b5b58` | `#abaaa5` |
| Wall | Behind an artwork, footer, quiet button | `#ecebe7` | `#222221` |
| Line | Thin lines in lists | `#cfcdc7` | `#41413f` |
| Focus | Focus outline | `#1b4fd8` | `#9cb8ff` |

Lowest text contrast: soft on wall, 5.7:1 in light and 6.8:1 in dark. WCAG AA asks for 4.5:1.

### The block

A block is a large area of flat colour with text on it. It is the only bright colour on the page.

| Name | Value | Contrast with its text |
|---|---|---|
| Block, the default when categories are off | `#f7cf1d` | 11.8:1 |
| Text on any block | `#171717` | |
| Button on a block | `#ffffff`, with `#171717` text | 17.9:1 |

### Category colours

Optional. The library names them by colour, and each site decides what they stand for.

| Tone | Value | Contrast with its text | In the mockup |
|---|---|---|---|
| Blue | `#a9c8f7` | 10.4:1 | Printmaking |
| Pink | `#f6b3c4` | 10.3:1 | Textiles |
| Orange | `#f3a36d` | 8.7:1 | Painting |
| Stone | `#cdcdc6` | 11.2:1 | Photography |
| Green | `#a3d7b1` | 11.0:1 | Books |
| Yellow | `#f6d55c` | 12.4:1 | Opinion |
| Lime | `#d2dd66` | 12.1:1 | Tequila |
| Sand | `#cbbca6` | 9.6:1 | Mezcal |
| Amber | `#efb25c` | 9.5:1 | Whiskey |
| Teal | `#a2d3c9` | 10.8:1 | Gin |

### Forms and errors

Added in step 3, approved by Brian.

| Name | Use | Light | Dark |
|---|---|---|---|
| Field | Edge of a text box, checkbox and radio | `#767672` | `#8a8a85` |
| Error | Edge and icon of something that is wrong | `#c01f1f` | `#ff7d6e` |

### Colour rules

- Blocks keep the same colour in dark theme, with the same dark text. Darker versions were tried and looked muddy.
- A category's colour fills its title area, pull quote and lead story, and a small square beside its name in lists.
- **Always print the category's name.** The square is decoration, at under 3:1 against a white page.
- Never use a block colour for text, lines, icons or buttons.
- Red is only for the edge and the icon of an error. Its words stay in ink. On a block, and in the Bevy theme, all of it is ink.
- One category per article or recipe page. A front page has two blocks at most, never touching.
- Artworks hang on wall grey, so no colour competes with them.

## Type

| Role | Font | Fallbacks | Used for |
|---|---|---|---|
| Headline | Besley | Rockwell, Georgia, serif | Titles, headings, quotes, large numbers, site name |
| Reading | Source Serif 4 | Georgia, serif | Article text, summaries, wall labels, reviews, method |
| Control | Archivo | system-ui, sans-serif | Buttons, menus, bylines, captions, facts |

All three are under the SIL Open Font License 1.1, checked in the Google Fonts repo.

Eight sizes, and no others:

| Size | Desktop | Phone, 860px and under | Line height | Used for |
|---|---|---|---|---|
| Small | 15px | 15px | 1.45 | Captions, notes under a name |
| Base | 17px | 17px | 1.45 | Controls, bylines, facts |
| Reading | 21px | 20px | 1.55 in articles, 1.4 elsewhere | Article text, wall labels, reviews |
| Large | 24px | 22px | 1.4 for text, 1.08 for headings | Summaries, method, headings in lists |
| Heading | 32px | 32px | 1.08 | Section headings, artwork title, site name |
| Lead | 40 to 68px, `4.4vw` | 40px | 1 | Lead story, long titles, measure amounts |
| Display | 42 to 92px, `6vw` | 42px | 1 | Pull quote, opinion |
| Title | 44 to 110px, `7.6vw` | 44px | 1 | Title of an article or recipe |

| Weight | Use |
|---|---|
| 400 | Text |
| 600 | Buttons, menus, names |
| 700 | Headings |
| 800 | Lead, display and title sizes |
| 900 | Site name only |

- Letter spacing is -0.02em on headings and -0.04em on lead, display, title and the site name. Text has none.
- A title longer than about 45 characters uses the lead size.
- **The largest value of a fluid size is at most 2.5 times its smallest.** Beyond that, browser zoom cannot double the text.
  In code, write the fixed values in `rem`, so the reader's own text size counts too.
- Article lines are about 60 to 75 characters on tablet and desktop, and never wider than 640px.
- Italics only for titles of works and real emphasis.

## Spacing

One scale: **4, 8, 12, 16, 24, 32, 48, 64, 96px**.

| Where | Desktop | Phone |
|---|---|---|
| Side margin | 32px, more above 1664px | 16px |
| Between columns | 24px | 16px |
| Between buttons | 8px | 8px |
| Above and below a row in a list | 12px | 12px |
| Between paragraphs | 24px | 24px |
| Inside a block, above and below | 32 to 48px, 64px in a pull quote | 24 to 32px, 48px in a pull quote |
| Above a section | 64 to 96px | 48 to 64px |
| Between a section heading and its content | 24px | 16 to 24px |

## Lines, corners and depth

- Lines are 1px. They go above each row in a list: facts, measures, shows, reviews and short reads.
- On a block, the line is its text colour at 35%.
- No lines around things, between sections or under headings. Space separates those, apart from the three looks of Separator:
  - **A thin line** between two groups of one list or menu, where space alone would look like a gap in one group. It can also stand
    upright between short things on one row, as high as the words.
  - **Three small squares** in a story, where it changes its subject. A plain `<hr>` in article text is the same mark.
  - **A double rule**, 3px of ink over 1px, above a part of a page that is unlike the rest, such as the letters. Once on a page.
- Separator was asked for by Brian on 29 December 2026 and built without a mockup. The squares were there before. Brian has not
  judged the other looks yet.
- Corners are square. There are no shadows and no gradients.

## Grid

- 12 equal columns, 1600px wide at most. Blocks and lead pictures run to the edges of the screen.
- **Text starts at column 5.** Section headings, bylines and dates sit in columns 1 to 4. This empty left side is what makes a
  page look like a wall, so do not fill it.

| Part | Columns on desktop |
|---|---|
| Title | 1 to 11 |
| Summary, facts, method, pictures in an article | 5 to 10 |
| Article text | 5 to 9, or 5 to 11 at 1150px and under |
| Lists | 5 to 12, in two or three columns |
| Front page lead | Picture 7, block 5 |
| Opinion | Block 7, picture 5 |
| Artwork | Picture 8, wall label 4 |
| Recipe | Picture 6, measures 6 |

At 860px and under, everything is one column.

## Pictures

- **Pictures in a row share one height, and keep their own shapes.** On a phone they are 250px high and scroll sideways, with
  the next one partly showing.
- Never crop an artwork on its own page or in a row. Lead pictures may be cropped.
- A picture is wider than the text around it.
- Captions are small and soft: first what it is, then the credit.
- If a picture is missing, the text takes its place. Never show an empty box.

## Controls

- Every control is at least 44px high and wide. The link on a headline is at least 46px high.
- **Main button:** ink with page-coloured text, one per group. **Quiet button:** wall grey with ink text, or white on a block.
- Hover underlines the words. Colour never changes alone.
- Links in text are always underlined. Headlines are underlined on hover.
- The current page has a 3px underline. The selected option is filled with ink.
- In a row of tabs, links or page numbers, the line for hover and the line for the current one are at the same height.
- Focus is a 3px outline with a 3px gap, in the focus colour, or `#171717` on a block. A link inside a sentence has no gap, so the
  outline does not cover the line above.
- **Text button:** underlined words with no fill, for Cancel, Close and Remove. Its words line up with the text above it.
- A form shows its label above the box, then the hint. An error goes below the box, with an icon and bold words, and the edge gets
  thicker. "Required" is a word beside the label, not a star.
- A pressed button has a 3px underline. A disabled one has no fill, a thin line and soft words. While loading, the words change and
  nothing moves.
- Sentence case everywhere.

## Movement

Asked for by Brian on 26 December 2026. Components stand still, apart from these:

- **Dialog** fades in and rises 12px in 200ms. It closes at once.
- **Drawer** slides in from its side of the window in 250ms, so that people see where it belongs. It closes at once.
- **Image viewer** fades in in 200ms and closes at once. A press on a spot of a zoomed picture slides it to the middle, at the speed
  of the browser. Zooming and going to another picture happen at once.
- **Accordion** opens and closes in 250ms, and the title that was pressed stays in place.
- **Button** can draw its hover line in 200ms.
- **Carousel** slides to the next pictures when an arrow is pressed, at the speed of the browser. It never moves by itself.
- **Skeleton** fades to 40% and back every 2 seconds, until the content is there. Asked for by Brian on 28 December 2026.
- **Spinner** makes a picture until the content is there. Beside words, four quarter discs turn into a new picture every
  second. In a larger place, a bar pulls three flat colours over a small print, wipes it away and starts the next one, with one
  pull every 1.25 seconds. Nothing fades or flashes. Asked for by Brian on 29 December 2026.

Movement shows where something came from, or that work is going on. It never delays a press or decorates, and only the
skeleton and the spinner repeat. People who ask for less motion get none.

## Lists that open

- The list of a select, the calendar of a date and a popover are page coloured, with the same thin edge as their box, and no shadow.
- The chosen one is filled with ink. Hover underlines the words.
- Phones keep their own pickers, which people know and which are easier to touch.

## The four pages

| Page | From top to bottom |
|---|---|
| Article | Title block, picture edge to edge, caption, text with the byline on the left, one pull quote, more stories in a row |
| Artwork | Picture on wall grey with its label beside it, facts, works hanging nearby |
| Front page | Lead story, new stories in a row, opinion block, shows, short reads |
| Recipe | Title block, picture beside the measures, method, facts, reviews, what to try next |

On the recipe page the title and measures share one colour, so it wraps around the picture.

## What a theme can change

| Can change | Stays the same |
|---|---|
| All page colours, in light and dark | One meaning for each colour name |
| The block colour, and category colours on or off, with any names | Dark text on blocks, and the name printed beside the colour |
| The three fonts, and their weights | Which role each font plays |
| Text sizes, within the 2.5 times rule | The eight steps |
| The 4px spacing step, side margin and widest width | The 12 columns and the order of the page |
| Corners, 0 by default | No shadows and no gradients |
| Line colour | 44px controls and visible focus |

A theme can cover the whole site or one part of a page. Whoever makes it must check its contrast again.

**The Bevy theme** is the first test. It needs Libre Franklin in all three roles, ink `#1a1a1c`, soft `#5c5d62`, line `#d6d7da`,
wall `#e4e5e7`, focus `#2468e5`, a 1220px page, and one colour for each of its ten spirits. Bevy has no dark theme, so its dark
colours are new work. Its exact values are in `docs/design/direction.md` in the Bevy repo.

## The docs home page

Approved by Brian in step 3. It is the only page where pictures move, apart from the readme on GitHub.

- Flat shapes in the category colours rearrange on a white wall, every 4 seconds. A Pause button is always there.
- Beside the reasons to use the library, the shapes rearrange as the reader scrolls. On a phone, each reason has its own picture.
- It ends with "Go on, break it": the page of a small print room, made only from components. Visitors choose what happens to it, such
  as an endless headline, a lost picture, a very small phone or an edition in Arabic, one by one or all at once. Asked for by Brian on
  30 December 2026, in place of one show made twice. Brian has not judged it yet.
- For people who ask for less motion, the wall waits for Play, and shapes change place without sliding.

## The docs playground

- It is a code editor in a window of its own, without the docs around it: examples on the left, code in the middle, the
  result on the right, and problems along the bottom. A phone shows one of these at a time. Brian asked for an editor
  in place of a form on a page. Brian has not judged this one yet.
- There is no link that carries someone's code. Opening it would run a stranger's code on our site.

## What to avoid

- Gradients, shadows, rounded cards, and boxes around things that a line or space can separate.
- Small all-caps labels, wide letter spacing, and text under 15px.
- More than one main button in a group, or a row of buttons where a list would do.
- Icons for decoration. Add one only when it is clearer than a word.
- Colour without a meaning, tinted page backgrounds, and coloured text.
- A grid of equal cards on the front page.
- A museum's logo, pictures, fonts or exact layout.

## Not designed yet

These are not in the mockup. Brian judges each one when it is first built.

- Questionnaire. Asked for by Brian on 29 December 2026 and built without a mockup: one question at a time in the headline font, with
  its count above a thin line that is thicker as far as the reader is. Next and Back stand below, at the left. Nothing slides. Brian
  has not judged it yet.
- A colour for success and for warnings. Notices use ink for now.
- Avatar. Asked for by Brian on 29 December 2026 and built without a mockup: a square of 32, 48 or 96px with the theme's corners. Without
  a picture it shows initials in ink on wall grey, in the headline font, or the control font at 32px. Several stand side by side, 4px
  apart, and never overlap. Brian has not judged it yet.
- Dialog, tabs and accordion. Built without a mockup: a flat grey behind the dialog, a 3px line under the chosen tab, and thin lines
  between the accordion's parts. On 26 December 2026 Brian asked for movement in the dialog and the accordion, and for one line
  under every tab.
- Image viewer. Asked for by Brian on 30 December 2026 and built without a mockup: one picture on wall grey over the whole window,
  uncropped, with square buttons in the page colour. Zoom and close stand at the top right, the arrows and the count below at the
  left, and the caption below from column 5. On the page, a square with a magnifying glass is cut out of the corner of the picture.
  It covers a little of an artwork, because readers on a phone would not know otherwise. Brian has not judged it yet.
- Card. Asked for by Brian on 29 December 2026 and built without a mockup: a flat, square area of wall grey or one block colour, for
  one thing that is not a story, such as a ticket. A picture reaches its edges, and may be cropped when it stands beside the words.
  Quiet buttons on it are page coloured. On a block the card is white, and its quiet buttons are wall grey. Stories stay without a
  box, in a story teaser. Brian has not judged it yet.
- Pagination and the calendar of a date. Asked for by Brian on 26 December 2026 and built without a mockup: a 3px line under the
  current page, no boxes, and a faint arrow at the ends. Brian has not judged them yet.
- Drawer. Asked for by Brian on 29 December 2026 and built without a mockup: a panel in the page colour, 400px wide and as high as the
  window, over the flat grey of the dialog. On a phone, 44px of the page stays in sight. The links of a menu are large rows without
  lines, and buttons stand at the bottom. Brian has not judged it yet.
- Skeleton. Asked for by Brian on 28 December 2026 and built without a mockup: words are flat bars in the line colour, pictures are wall
  grey in their own shape. Approved by Brian the same day, with the pulse.
- Spinner. Asked for by Brian on 29 December 2026, "make it artistic", and built without a mockup: flat shapes in ink, the line colour
  and one block colour, with words beside or below them. Brian has not judged it yet. It uses the bright colour outside a block with
  text, and this is why: it is the site's own block colour, or the colour of the category that is loading, so it keeps its one
  meaning. It is small, there is one on a page, and it goes when the content comes. It never has to be seen to understand the page,
  because the words say the same. On a block, white takes its place.
- Carousel. Asked for by Brian on 29 December 2026 and built without a mockup: a row at one height, 375px on desktop, that scrolls to
  the edges of the screen, or one picture at a time on wall grey. Two square arrows and a count stand below, at the left. Approved
  by Brian the same day.
- Search field. Asked for by Brian on 30 December 2026 and built without a mockup: a text box with a square ink button at its end that
  shows a magnifying glass, and a small cross beside it while there are words. A large one is 64px high. The suggestions follow
  "Lists that open", as wide as the box, with a small soft line under a name. The active one is filled with ink and underlined.
  Nothing slides. Brian has not judged it yet.
- Poll. Asked for by Brian on 29 December 2026 and built without a mockup: the question at heading size, radios and a Vote button, and
  then the results in the same place. A result is a flat ink bar, 12px high, with the words and the percentage above it and a thin line
  under its whole width. When the reader has voted, the other bars are ink at 55%, which is at least 3:1 on the page and on every block.
  A bar counts as a line, so it never has a block colour. It does not grow or slide. Brian has not judged it yet.
- Popover, with footnotes and hard words. Asked for by Brian on 30 December 2026 and built without a mockup: a panel in the page
  colour, 320px wide at most, with the thin edge of the lists that open and no arrow. It opens at once, 8px below the start of its
  button. Links in it are rows without lines. A footnote is a small bold number in the control font, and a hard word has a dotted line
  under it, so that neither looks like a link. On paper, the note stands in brackets. Brian has not judged it yet.
- Print. Asked for before version 1.0 and built without a mockup: ink on white, also when the page is dark on a screen. Pictures are
  never cropped and are at most 16cm high, or 10cm in a carousel, so that the caption fits below. Rows that scroll sideways go on in
  the next row, and the closed parts of an accordion are open. Tabs print only the chosen part. Buttons, the site's links and page
  numbers are left out, and a footer prints only when it has a note. Brian has not judged it yet.

## What was checked

On 25 December 2026, in one Chromium browser: all four pages, with and without category colours, in light and dark, at 320,
390, 720, 768, 1024, 1440 and 1920px wide.

- Text contrast, headings in order, picture descriptions, visible focus, 44px touch height (except links inside a sentence),
  and no sideways scrolling of the page.
- 720px is the same layout as 200% zoom on a 1440px screen, and 320px the same as 400% on a 1280px one.

**Not checked:** Safari, Firefox, a real phone, VoiceOver, a full walk through by keyboard, larger text set in the browser,
Windows high contrast mode, very long words, and languages other than English.
