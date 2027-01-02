# newsprint-ui

## 1.0.0

### Major Changes

- [#34](https://github.com/baguilar1998/newsprint-ui/pull/34) [`c88e28d`](https://github.com/baguilar1998/newsprint-ui/commit/c88e28d0d2d54d375bfba18906cb8e6a52c0d6bc) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Newsprint UI 1.0. From now on, a change that can break your site comes only in a new major version, such as 2.0. That holds for every
  component, option and file, and for every CSS class, data attribute and CSS variable that the docs name. The Releases page has a guide
  for coming from 0.x.

### Minor Changes

- [#35](https://github.com/baguilar1998/newsprint-ui/pull/35) [`c88c0df`](https://github.com/baguilar1998/newsprint-ui/commit/c88c0df3417c3d869bcbb91fae29130fd4c3dc44) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Breaking: remove `newsprint-ui/themes/bevy.css`. It is the theme of one site, and not part of a library for every site. If you use it,
  copy `node_modules/newsprint-ui/dist/themes/bevy.css` from version 0.4 into your own project, and import it from there.

- [#36](https://github.com/baguilar1998/newsprint-ui/pull/36) [`deab7b4`](https://github.com/baguilar1998/newsprint-ui/commit/deab7b47f3bfb7d2b97e7619d3afdd436520e332) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Breaking: the words of the calendar in TextInput are options of their own, as in every other component. Write
  `calendarText="…" previousMonthText="…" nextMonthText="…"` in place of
  `dateWords={{ open: "…", previousMonth: "…", nextMonth: "…" }}`. The type `DateWords` is gone.

- [#40](https://github.com/baguilar1998/newsprint-ui/pull/40) [`ee1fd64`](https://github.com/baguilar1998/newsprint-ui/commit/ee1fd648552f2bc5f50344952afd785aca3ee976) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Breaking: two names are the same as elsewhere. The middle size of Avatar is `size="base"`, not `size="medium"`, and its CSS class is
  `np-avatar-base`. The type `ControlProps`, for `useFieldControl`, is `FieldControlProps`.

- [#33](https://github.com/baguilar1998/newsprint-ui/pull/33) [`573e959`](https://github.com/baguilar1998/newsprint-ui/commit/573e959a7a0fc868d28f32231d2a80c62d12f1b4) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add print styles. On paper, words are dark also when the page is dark on a screen, and a picture and its caption stay together. The
  pictures of a Carousel or a StoryGrid that scroll sideways go on in the next row, and the closed parts of an Accordion are open. Buttons,
  the links in SiteHeader and SiteFooter, Pagination and SkipLink are left out, and so is a SiteFooter without a `note`.

- [#37](https://github.com/baguilar1998/newsprint-ui/pull/37) [`10b7cc3`](https://github.com/baguilar1998/newsprint-ui/commit/10b7cc3a79626f63e6d05fdfc09f56af63d554ba) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Breaking: SearchField is written like the other components. Its `countText` gets an object, as in Carousel, ImageViewer and
  Questionnaire: write `countText={({ total }) => …}` in place of `countText={(count) => …}`. The type `SearchSuggestion` is
  `SearchFieldSuggestion`, and `SuggestionLinkProps` is `SearchFieldLinkProps`.

- [#39](https://github.com/baguilar1998/newsprint-ui/pull/39) [`d2699ce`](https://github.com/baguilar1998/newsprint-ui/commit/d2699cec533d979285b7a7edacee9a1864c4207b) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Breaking: two mistakes no longer pass the type check. Give `Footnote` a `number` or a `word`, and not both: without them, a screen
  reader said "Note undefined". Give `Skeleton` a `width` and a `height`, or neither: with one of them, it was a line of text. Both props
  are types now, so write `type MyProps = FootnoteProps & { … }` in place of `interface MyProps extends FootnoteProps`.

- [#38](https://github.com/baguilar1998/newsprint-ui/pull/38) [`e519378`](https://github.com/baguilar1998/newsprint-ui/commit/e51937850682128f63431ecfeac6f28b8f5f48f7) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Breaking: the StoryTeaser that stands in a list is `variant="list"`, not `variant="row"`. "Row" now always means side by side, as in
  `<Carousel layout="row">`. The CSS class `np-story-teaser-row` is `np-story-teaser-list`.

## 0.4.0

### Minor Changes

- [#28](https://github.com/baguilar1998/newsprint-ui/pull/28) [`44f6bc4`](https://github.com/baguilar1998/newsprint-ui/commit/44f6bc4cb626383044839e7ab895b6c1a79df1fe) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add ImageViewer and ImageViewerPicture, to look closely at a picture. Each picture gets a button in its corner that opens it over the
  whole window, uncropped, with its caption and credit. Readers zoom and move around with buttons, fingers, a mouse or the keyboard, and
  go on to the other pictures of the story. A larger file loads only when somebody opens it. Also add `ZoomInIcon` and `ZoomOutIcon`.

- [#27](https://github.com/baguilar1998/newsprint-ui/pull/27) [`a9b4084`](https://github.com/baguilar1998/newsprint-ui/commit/a9b408495e262a1bb4e4274258814d75000a9827) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Popover, a small panel beside the button that was pressed, for a few links, ways to share or a short explanation. It takes the place
  of the tooltip and the menu of other libraries, opens on a press and also before JavaScript starts, and closes when a reader follows a
  link in it. `Footnote` puts one inside a sentence, on a number or on a hard word, and prints the note in brackets.

- [#26](https://github.com/baguilar1998/newsprint-ui/pull/26) [`0660b81`](https://github.com/baguilar1998/newsprint-ui/commit/0660b8100231386a72e0d1dc3f2c201802caae78) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add SearchField, for the search of a magazine or a museum. It has a button that searches and one that empties the box, and shows the
  suggestions that you give it while someone types. A suggestion is a link to a page or words to search for, with a soft second line. It
  works in a Field, a Dialog and a header, with the `Link` of your router, and before JavaScript starts it is a normal form.

## 0.3.0

### Minor Changes

- [#22](https://github.com/baguilar1998/newsprint-ui/pull/22) [`3707980`](https://github.com/baguilar1998/newsprint-ui/commit/370798003313b48535c9b9ac2983ad9becae4ccd) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Avatar, for the face of an author, an artist or a commenter. Without a picture, or when it cannot load, it shows the initials of
  the name. Byline can show one or several beside the names with `avatars`.

- [#19](https://github.com/baguilar1998/newsprint-ui/pull/19) [`d5ca7d2`](https://github.com/baguilar1998/newsprint-ui/commit/d5ca7d25e0fb0aa236151149d372d631d12e897b) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Card, for one thing that is not a story, such as a ticket, a workshop, a newsletter or an author. It is a flat area of wall grey
  or a block colour, with a title, a picture that reaches its edges, and buttons that line up in a row of cards. In a `StoryGrid` with
  `layout="list"`, a card has no line above it. For stories, keep using `StoryTeaser`.

- [#16](https://github.com/baguilar1998/newsprint-ui/pull/16) [`02f5267`](https://github.com/baguilar1998/newsprint-ui/commit/02f5267ef670b68a3f64449a9894c28ee197c0f6) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Carousel, for pictures or stories on one line with arrows to move along it. A row hangs them at one height with the next one
  partly showing, and `layout="one"` shows one at a time. It scrolls with a finger, a trackpad or the keyboard, and nothing moves
  by itself.

- [#21](https://github.com/baguilar1998/newsprint-ui/pull/21) [`b0f3c1c`](https://github.com/baguilar1998/newsprint-ui/commit/b0f3c1c148d4878c9dc009927bb76961e3d8d3a3) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Drawer, for a menu, filters or a list that slides in from a side of the window. It works like a Dialog, keeps a strip of the page
  in sight, and closes when a reader follows a link in it. Links in a `<nav>` become large rows, and `DialogActions` stands at the bottom.

- [#20](https://github.com/baguilar1998/newsprint-ui/pull/20) [`37f75cd`](https://github.com/baguilar1998/newsprint-ui/commit/37f75cd61ed83e4ac95b46b26458858a2392c43d) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Poll, for one question inside a story. Readers choose an answer and vote, and the results take the place of the question as flat
  bars with percentages. It waits for your server, says when a vote was not sent, and can be closed. Before JavaScript starts it is a
  normal form.

- [#24](https://github.com/baguilar1998/newsprint-ui/pull/24) [`7e9065d`](https://github.com/baguilar1998/newsprint-ui/commit/7e9065d74494f80ed597bd041a51531dae53bf4a) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Questionnaire, for a few questions that show one at a time and end in a thank-you or a result. It is made from the fields you
  already use, checks each answer before the next question, and keeps all of them in one real form. A question can depend on an answer
  before it, and without JavaScript all questions show as one form.

- [#18](https://github.com/baguilar1998/newsprint-ui/pull/18) [`597a339`](https://github.com/baguilar1998/newsprint-ui/commit/597a3393d34c243c84089556bb200e13479afefa) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Separator, for a line between two groups, three small squares where a story changes its subject, or a double rule above a new
  part of a page. `orientation="vertical"` stands between short things on one row. A plain `<hr>` in ArticleText looks the same as
  before.

- [#23](https://github.com/baguilar1998/newsprint-ui/pull/23) [`5db50e3`](https://github.com/baguilar1998/newsprint-ui/commit/5db50e345337d2879bcb5e9b2f7105bd818b5ee8) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Spinner, for a wait when you do not know what shape will come, such as a search or a picture that is being prepared. Beside
  words, four flat shapes turn into a new picture every second. With `variant="print"`, a bar prints a small picture one colour at a
  time. Screen readers hear its words once, and it stands still for people who ask for less motion.

## 0.2.0

### Minor Changes

- [#14](https://github.com/baguilar1998/newsprint-ui/pull/14) [`7c6a24e`](https://github.com/baguilar1998/newsprint-ui/commit/7c6a24e94fcbf3728c9cf8699ed2c2a5352f0068) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Skeleton and SkeletonGroup, grey lines and shapes that keep the place of words and pictures while they load. They pulse
  slowly, show only when the wait is longer than 300 milliseconds, and tell screen readers that something is loading.

## 0.1.1

### Patch Changes

- [#11](https://github.com/baguilar1998/newsprint-ui/pull/11) [`9049159`](https://github.com/baguilar1998/newsprint-ui/commit/904915907d7d36d1ae0ed7c2ebf41ef77c553910) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Give the page on npm a full README, with install steps and links to the docs.

## 0.1.0

### Minor Changes

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Accordion and AccordionItem, parts of a page that open and close, several at once or one at a time, also by link. They open and close
  smoothly.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add ArticleHeader, the title, summary and details at the top of an article, on the page or filled with the colour of its category.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add ArticleText, which gives the plain HTML of an article its type, space and width, with a place for a byline beside it.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add ArtworkFacts and Fact, a list of names and values such as date, medium and size, that leaves out what is missing.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add ArtworkLabel, the card beside a work on a museum wall, with the work hanging next to it on wall grey.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Breadcrumbs, the path of links to a page, which wraps on a phone without hiding anything.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Byline, which says who wrote a story and when, with room for more lines and buttons.

- [`b77c73f`](https://github.com/baguilar1998/newsprint-ui/commit/b77c73ff58490b845dc4f8a5e1692d302f14d896) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Checkbox, for one yes or no or several choices in a FieldGroup, with its own hint and error.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Dialog and DialogActions, for a question, a form or a note on top of the page, built on the browser's own `<dialog>`. It fades in
  as it opens.

- [`b77c73f`](https://github.com/baguilar1998/newsprint-ui/commit/b77c73ff58490b845dc4f8a5e1692d302f14d896) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Field and FieldGroup, which tie a label, hint and error to any form control, and `useFieldControl()` for your own controls.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Figure, a picture with its caption and credit, in a column or edge to edge, that closes its place when the picture is missing.

- [`1d22e7c`](https://github.com/baguilar1998/newsprint-ui/commit/1d22e7c041c5faef554656a6790a4c707d33e9b6) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Button, a theme in light and dark, and category colours.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Heading, for titles, sections and headline links, and `headingClass()` for the same look on any element.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add IconButton, a square button with an icon and a label that is read out.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add nine icons: close, search, share, chevron down, arrow left, arrow right, calendar, check and alert.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Notice, for notes, success messages and errors, and an error colour in every theme.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add PageSection, which puts a heading beside or above one part of a page.

- [#3](https://github.com/baguilar1998/newsprint-ui/pull/3) [`c6be13d`](https://github.com/baguilar1998/newsprint-ui/commit/c6be13dcf4567dfef6f1bf72f10b430eeb850124) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Pagination, numbered links or buttons to the pages of a long list, which fits on one row on a phone.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add PullQuote, one strong sentence from an article, very large on a block of colour, with an optional source.

- [`b77c73f`](https://github.com/baguilar1998/newsprint-ui/commit/b77c73ff58490b845dc4f8a5e1692d302f14d896) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add RadioGroup and Radio, for choosing one of a few, with a hint and error for the question and a hint for each choice.

- [`b77c73f`](https://github.com/baguilar1998/newsprint-ui/commit/b77c73ff58490b845dc4f8a5e1692d302f14d896) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Select, the browser's own list in the look of the library, with a small text look for the order of a list. In Chrome,
  Edge and Safari on a computer, the open list has the same look.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add SiteFooter, the bottom of every page, with the site's name, its links and a small note.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add SiteHeader, the top of every page, with the name of the site, its main links and room for buttons.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add SkipLink, which lets people who use a keyboard jump past the menu.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add StoryGrid, which hangs stories in a row with their pictures at one height, or sets them in a list of two or three columns.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add StoryLabel, the name of a story's category with a small square of its colour.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add StoryTeaser, which shows a story, artwork, show or recipe on another page, in a row, a list, or large on a block of colour.

- [`6e9c848`](https://github.com/baguilar1998/newsprint-ui/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Tabs, TabList, Tab and TabPanel, which show one part of a page at a time and stay open to links and the browser's search.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add TagList, a row of topics or filters that wraps and is read out as a list.

- [`b77c73f`](https://github.com/baguilar1998/newsprint-ui/commit/b77c73ff58490b845dc4f8a5e1692d302f14d896) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add TextArea, for answers of more than one line.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add `variant="text"` to Button for actions that matter least, such as Cancel, and stop buttons from shrinking below their words.

- [`b77c73f`](https://github.com/baguilar1998/newsprint-ui/commit/b77c73ff58490b845dc4f8a5e1692d302f14d896) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add TextInput, one box for every type of browser input, with an optional fixed character such as @. A date has a
  calendar in the look of the library, and phones keep their own.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add TextLink for links in a sentence or on their own, and `linkClass()` for the links of any router.

- [`f89a76c`](https://github.com/baguilar1998/newsprint-ui/commit/f89a76ca5e86d575dd242c2f2041af1d3279c767) Thanks [@baguilar1998](https://github.com/baguilar1998)! - Add Text, for paragraphs, captions and facts, and `textClass()` for the same look on any element.
