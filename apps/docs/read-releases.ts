import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { Change, Release } from "./app/site-data.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));

const oneLine = (text: string) => text.trim().replace(/\s+/g, " ");

/** "[#12](…) [`abc1234`](…) Thanks [@ines](…)! - ", which @changesets/changelog-github puts before each change. */
const source = /^((?:\[[^\]]+\]\([^)]+\) ?)*)(?:Thanks ((?:\[@[^\]]+\]\([^)]+\)(?:, )?)+)! ?)?- /;

function readChange(entry: string): Change {
  const [before = "", links = "", thanks = ""] = entry.match(source) ?? [];
  const [, number, url = ""] = links.match(/\[#(\d+)\]\(([^)]+)\)/) ?? [];
  return {
    text: oneLine(entry.slice(before.length).split(/^#/m)[0]!).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
    ...(number && {
      pull: { number: Number(number), url, authors: [...thanks.matchAll(/\[@([^\]]+)\]/g)].map(([, name]) => name!) },
    }),
  };
}

export function readChangelog(changelog: string): Release[] {
  return changelog
    .split(/^## /m)
    .slice(1)
    .map((release) => {
      const [version = "", ...changes] = release.split(/^- /m);
      return { name: version.split("\n")[0]!.trim(), changes: changes.map(readChange) };
    });
}

/** The words of a changeset. An empty one describes a change that nobody will notice, so it is left out. */
export const readChangeset = (changeset: string) => oneLine(changeset.split(/^---$/m).slice(2).join("---"));

export async function readReleases(): Promise<Release[]> {
  const folder = `${root}.changeset/`;
  const files = (await readdir(folder)).filter((file) => file.endsWith(".md") && file !== "README.md");
  const texts = await Promise.all(files.map(async (file) => readChangeset(await readFile(folder + file, "utf8"))));
  const coming = texts.filter(Boolean).map((text) => ({ text }));
  const published = readChangelog(await readFile(`${root}packages/react/CHANGELOG.md`, "utf8").catch(() => ""));
  const name = published.length ? "Coming next" : "Coming in 0.1";
  return coming.length ? [{ name, changes: coming }, ...published] : published;
}
