import { chromium, firefox, webkit } from "playwright";
import { checkMenu, checkSite } from "./around.ts";
import { findProblems } from "./checks.ts";
import { findHomeProblems } from "./home.ts";
import { findLookProblems, paths, readerCount } from "./looks.ts";
import { playgroundTests } from "./playground.ts";
import { checkSearch } from "./search.ts";
import { serveSite } from "./site.ts";
import { checkStart } from "./start.ts";
import { checkThemeMaker } from "./theme-maker.ts";

const { site, server } = await serveSite();
const problems = await Promise.all(
  [chromium, firefox, webkit].map(async (type) => [
    ...(await findLookProblems(type, site)),
    ...(await findHomeProblems(type, site)),
    ...(await findProblems("Search", type, site, checkSearch)),
    ...(await findProblems("Get started", type, site, checkStart)),
    ...(await findProblems("Theme maker", type, site, checkThemeMaker)),
    ...(await Promise.all(playgroundTests.map((test) => findProblems("The playground", type, site, test)))).flat(),
    ...(await findProblems("The menu", type, site, checkMenu)),
    ...(await findProblems("The site", type, site, checkSite)),
  ]),
);
await server.close();

const found = problems.flat();
console.log(found.join("\n") || `${paths.length} docs pages passed for ${readerCount} kinds of reader`);
process.exitCode = found.length ? 1 : 0;
