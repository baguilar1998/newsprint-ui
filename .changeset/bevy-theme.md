---
"newsprint-ui": minor
---

Breaking: remove `newsprint-ui/themes/bevy.css`. It is the theme of one site, and not part of a library for every site. If you use it,
copy `node_modules/newsprint-ui/dist/themes/bevy.css` from version 0.4 into your own project, and import it from there.
