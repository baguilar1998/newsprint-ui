import {
  Button,
  buttonClass,
  Checkbox,
  FieldGroup,
  Heading,
  IconButton,
  SearchIcon,
  SiteHeader,
  StoryTeaser,
  Text,
} from "newsprint-ui";
import { useState } from "react";
import { Link } from "react-router";
import { playgroundPage } from "../pages.ts";

const twists = {
  headline: "The editor could not cut the headline",
  picture: "The picture never arrived",
  menu: "Marketing wants ten more links",
  phone: "The reader has a very small phone",
  night: "It is two in the morning",
  arabic: "The print room opens in Cairo",
};

type Twist = keyof typeof twists;
const everything = Object.keys(twists) as Twist[];

const english = {
  site: "Harbour Print Room",
  search: "Search",
  links: ["Shows", "Visit"],
  moreLinks: [
    "Stories",
    "Works",
    "Artists",
    "Members",
    "Shop",
    "Podcast",
    "Newsletter",
    "Other newsletter",
    "Careers",
    "Press",
  ],
  title: "Paper Weather",
  longTitle:
    "Paper Weather, or how sixty prints of rain, wind and one very large wave crossed two oceans, survived three fires and still arrived before the press release",
  summary: "Rain, wind and one very large wave, in sixty prints.",
  details: "Until 28 February",
  book: "Book a ticket",
};

const arabic: typeof english = {
  site: "قاعة الميناء للمطبوعات",
  search: "بحث",
  links: ["المعارض", "الزيارة"],
  moreLinks: [
    "القصص",
    "الأعمال",
    "الفنانون",
    "الأعضاء",
    "المتجر",
    "البودكاست",
    "النشرة",
    "النشرة الأخرى",
    "الوظائف",
    "الصحافة",
  ],
  title: "طقس من ورق",
  longTitle:
    "طقس من ورق، أو كيف عبرت ستون مطبوعة عن المطر والريح وموجة هائلة محيطين، ونجت من ثلاثة حرائق، ووصلت مع ذلك قبل البيان الصحفي",
  summary: "مطر وريح وموجة هائلة، في ستين مطبوعة.",
  details: "حتى 28 فبراير",
  book: "احجز تذكرة",
};

function ShowPage({ happened }: { happened: Twist[] }) {
  const has = (twist: Twist) => happened.includes(twist);
  const words = has("arabic") ? arabic : english;
  const links = has("menu") ? [...words.links, ...words.moreLinks] : words.links;
  return (
    <div
      className="show-page"
      lang={has("arabic") ? "ar" : "en"}
      dir={has("arabic") ? "rtl" : "ltr"}
      data-np-scheme={has("night") ? "dark" : "light"}
      data-small={has("phone") || undefined}
    >
      <SiteHeader
        label="Example"
        name={<a href="#break-it">{words.site}</a>}
        actions={
          <IconButton label={words.search} variant="text">
            <SearchIcon />
          </IconButton>
        }
      >
        {links.map((link, index) => (
          <a key={link} href="#break-it" aria-current={index === 0 ? "page" : undefined}>
            {link}
          </a>
        ))}
      </SiteHeader>
      <StoryTeaser
        variant="lead"
        level={3}
        block="teal"
        title={<a href="#break-it">{has("headline") ? words.longTitle : words.title}</a>}
        picture={
          <img
            src={has("picture") ? "data:," : "/pictures/rain-bridge.jpg"}
            width={823}
            height={1200}
            alt=""
            loading="lazy"
          />
        }
        summary={words.summary}
        details={words.details}
      >
        <a className={buttonClass({ variant: "main" })} href="#break-it">
          {words.book}
        </a>
      </StoryTeaser>
    </div>
  );
}

function report(count: number) {
  if (count === 0) return "Nothing has happened yet.";
  if (count === everything.length) return "It all happened at once. You can still book a ticket.";
  return `${count} of ${everything.length} things happened. The page is fine.`;
}

export function BreakIt() {
  const [happened, setHappened] = useState<Twist[]>([]);
  const isAll = happened.length === everything.length;
  return (
    <section className="break-it" aria-labelledby="break-it">
      <Heading id="break-it" size="display">
        Go on, break it
      </Heading>
      <Text size="large">
        No site stays the way it was designed. Here is a small one, made with Newsprint UI. Choose what happens to it.
      </Text>
      <FieldGroup label="What happens" hideLabel className="twists">
        {everything.map((twist) => (
          <Checkbox
            key={twist}
            checked={happened.includes(twist)}
            onChange={({ target }) =>
              setHappened(target.checked ? [...happened, twist] : happened.filter((other) => other !== twist))
            }
          >
            {twists[twist]}
          </Checkbox>
        ))}
      </FieldGroup>
      <div className="twists-all">
        <Button onClick={() => setHappened(isAll ? [] : everything)}>
          {isAll ? "Put it all back" : "All at once"}
        </Button>
        <Text role="status">{report(happened.length)}</Text>
      </div>
      <div className="show">
        <ShowPage happened={happened} />
      </div>
      <div className="stack">
        <Text>It is early work. You could be the first to make something with it.</Text>
        <div className="hero-links">
          <Link className={buttonClass({ variant: "main" })} to="/start">
            Get started
          </Link>
          <Link className={buttonClass()} to={playgroundPage.path}>
            Try the playground
          </Link>
          <a className={buttonClass()} href="https://github.com/baguilar1998/newsprint-ui">
            See the code on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
