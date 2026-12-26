import { execFileSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";

/** Turn this on in the pull request that is meant to release 1.0. */
const planned1 = false;

const steps = ["patch", "minor", "major"];
const manifestPath = "packages/react/package.json";
const notForUsers = /\.(test|stories)\.tsx?$|\.mdx$|\.md$|\/(__screenshots__|examples)\//;
const problems: string[] = [];

process.chdir(new URL("..", import.meta.url).pathname);

const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" });
const linesOf = (text: string) => text.split("\n").filter(Boolean);
const isChangeset = (path: string) => /^\.changeset\/[^/]+\.md$/.test(path) && !path.endsWith("/README.md");

function readChangeset(path: string, text: string) {
  const [, header = ""] = text.match(/^---\r?\n([\s\S]*?)^---/m) ?? [];
  const releases = [...header.matchAll(/^["']?([^"':\s]+)["']?:\s*(\w+)/gm)].map(([, name = "", step = ""]) => ({
    name,
    step,
  }));
  return { path, releases };
}

function nextVersion(version: string, step: string) {
  const [major = 0, minor = 0, patch = 0] = version.split(".").map(Number);
  if (step === "major") return `${major + 1}.0.0`;
  return step === "minor" ? `${major}.${minor + 1}.0` : `${major}.${minor}.${patch + 1}`;
}

/** The parts of package.json that reach people. The version has its own check. */
function forUsers(manifest: Record<string, unknown>) {
  const { version, scripts, devDependencies, ...rest } = manifest;
  return JSON.stringify(rest);
}

async function checkWaiting() {
  const paths = (await readdir(".changeset")).map((file) => `.changeset/${file}`).filter(isChangeset);
  const waiting = await Promise.all(paths.map(async (path) => readChangeset(path, await readFile(path, "utf8"))));
  const { version } = JSON.parse(await readFile(manifestPath, "utf8"));
  for (const { path, releases } of waiting) {
    for (const { name, step } of releases) {
      if (name !== "newsprint-ui") problems.push(`${path} names ${name}. Name only newsprint-ui, the package on npm.`);
      if (step === "major" && version.startsWith("0.") && !planned1) {
        problems.push(
          `${path} says "major", which would release 1.0. Before 1.0, a change that breaks something is "minor".`,
        );
      }
    }
  }
}

async function checkAgainst(ref: string) {
  const base = git("merge-base", ref, "HEAD").trim();
  const changed = linesOf(git("diff", "--name-only", "--no-renames", base));
  const before = linesOf(git("ls-tree", "-r", "--name-only", base, ".changeset/")).filter(isChangeset);
  const after = (await readdir(".changeset")).map((file) => `.changeset/${file}`).filter(isChangeset);
  const old = JSON.parse(git("show", `${base}:${manifestPath}`));
  const now = JSON.parse(await readFile(manifestPath, "utf8"));

  if (old.version !== now.version) {
    const waiting = before.flatMap((path) => readChangeset(path, git("show", `${base}:${path}`)).releases);
    const highest = Math.max(-1, ...waiting.map(({ step }) => steps.indexOf(step)));
    const expected = highest < 0 ? old.version : nextVersion(old.version, steps[highest]!);
    if (now.version !== expected || after.length) {
      problems.push(
        `The version went from ${old.version} to ${now.version} by hand. Only "Prepare the next release" may change it.`,
      );
    }
    return;
  }

  const reachesUsers = changed.filter(
    (path) =>
      (path.startsWith("packages/react/src/") && !notForUsers.test(path)) ||
      /^packages\/tokens\/(src|scripts)\//.test(path) ||
      /^packages\/react\/(README\.md|LICENSE|tsdown\.config\.ts|scripts\/.+)$/.test(path),
  );
  if (forUsers(old) !== forUsers(now)) reachesUsers.push(manifestPath);

  const added = after.some((path) => changed.includes(path) || !before.includes(path));
  if (reachesUsers.length && !added) {
    problems.push(
      [
        "This changes what people get from npm, but nothing describes it for the next release:",
        ...reachesUsers.map((path) => `  ${path}`),
        'Run "pnpm changeset". If nobody will notice the change, run "pnpm changeset --empty".',
      ].join("\n"),
    );
  }
}

await checkWaiting();
const [ref] = process.argv.slice(2);
if (ref) await checkAgainst(ref);

for (const problem of problems) console.error(problem);
if (problems.length) process.exitCode = 1;
else console.log("The changesets are fine.");
