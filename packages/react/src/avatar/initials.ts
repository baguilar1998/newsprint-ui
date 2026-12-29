/** Letters that a virama joins stay together. Intl.Segmenter can cut them differently on a server than in a browser. */
const letter = /(?:\p{L}\p{M}*(?:\u094D|\u09CD|\u0ACD|\u0B4D|\u0C4D|\u0CCD|\u0D4D)\u200D?)*\p{L}\p{M}*|\p{N}/u;
const writtenWithoutSpaces = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const joinsItsLetters = /\p{Script=Arabic}/u;
const suffix = /^(?:jr|sr|ii|iii|iv)\.?$/i;

/** The first letter of the first and the last word. "Ludwig van Beethoven" gives "LB". */
export function initialsOf(name: string): string {
  const words = name.normalize().split(/\s+/);
  const letters = words
    .filter((word, index) => index === 0 || !suffix.test(word))
    .flatMap((word) => word.match(letter)?.[0] ?? []);
  const first = letters[0] ?? [...name.trim()][0] ?? "";
  if (letters.length < 2 || writtenWithoutSpaces.test(first)) return first;
  return first + (joinsItsLetters.test(first) ? "\u200C" : "") + letters.at(-1);
}
