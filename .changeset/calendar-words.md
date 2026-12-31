---
"newsprint-ui": minor
---

Breaking: the words of the calendar in TextInput are options of their own, as in every other component. Write
`calendarText="…" previousMonthText="…" nextMonthText="…"` in place of
`dateWords={{ open: "…", previousMonth: "…", nextMonth: "…" }}`. The type `DateWords` is gone.
