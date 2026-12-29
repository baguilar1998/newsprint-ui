import { describe, expect, test } from "vitest";
import { initialsOf } from "./initials.ts";

describe("initials", () => {
  test.each([
    ["two words", "Ines Calloway", "IC"],
    ["one word", "Colette", "C"],
    ["small words in the middle", "Ludwig van Beethoven", "LB"],
    ["letters with dots", "J. R. R. Tolkien", "JT"],
    ["a hyphen", "Jean-Luc Godard", "JG"],
    ["a mark before the letter", "‘Abd al-Rahman “Kid” (Munif)", "AM"],
    ["a name written small", "bell hooks", "bh"],
    ["Jr. and other endings", "Martin Luther King Jr.", "MK"],
    ["an ending in small letters", "Sammy Davis jr", "SD"],
    ["a word that only looks like an ending", "Sr. Corita", "SC"],
    ["extra spaces", "  Ines \u00a0 Calloway\n", "IC"],
    ["a number", "99 Posters", "9P"],
    ["words without letters", "Ines & Marc", "IM"],
    ["an accent as one or as two characters", "E\u0301mile Zola", "\u00c9Z"],
    ["a letter outside the first 65,536", "𝒜da Lovelace", "𝒜L"],
    ["Cyrillic", "Анна Ахматова", "АА"],
    ["Hebrew", "עמוס עוז", "עע"],
    ["Arabic letters do not join", "نجيب محفوظ", "ن\u200cم"],
    ["Hindi vowels stay with their letter", "रवीन्द्रनाथ ठाकुर", "रठा"],
    ["Hindi letters that are written as one", "क्षितिज", "क्षि"],
    ["Chinese", "王小波", "王"],
    ["Japanese, with a space", "葛飾 北斎", "葛"],
    ["Korean, also in loose parts", "김 민수".normalize("NFD"), "김"],
    ["only signs", "??", "?"],
    ["an emoji", "🦊", "🦊"],
    ["nothing", " ", ""],
  ])("%s", (_, name, initials) => {
    expect(initialsOf(name)).toBe(initials);
  });
});
