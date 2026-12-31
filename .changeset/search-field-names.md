---
"newsprint-ui": minor
---

Breaking: SearchField is written like the other components. Its `countText` gets an object, as in Carousel, ImageViewer and
Questionnaire: write `countText={({ total }) => …}` in place of `countText={(count) => …}`. The type `SearchSuggestion` is
`SearchFieldSuggestion`, and `SuggestionLinkProps` is `SearchFieldLinkProps`.
