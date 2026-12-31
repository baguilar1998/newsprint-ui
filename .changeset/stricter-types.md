---
"newsprint-ui": minor
---

Breaking: two mistakes no longer pass the type check. Give `Footnote` a `number` or a `word`, and not both: without them, a screen
reader said "Note undefined". Give `Skeleton` a `width` and a `height`, or neither: with one of them, it was a line of text. Both props
are types now, so write `type MyProps = FootnoteProps & { … }` in place of `interface MyProps extends FootnoteProps`.
