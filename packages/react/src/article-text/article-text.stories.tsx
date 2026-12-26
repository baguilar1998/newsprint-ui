import type { Meta, StoryObj } from "@storybook/react-vite";
import rainBridge from "../../../../mockups/shared/pictures/rain-bridge.jpg";
import wave from "../../../../mockups/shared/pictures/wave.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Button, Byline, Figure, PullQuote, StoryLabel } from "../index.ts";
import AsideExample from "./examples/aside.tsx";
import BreakExample from "./examples/break.tsx";
import FromACmsExample from "./examples/from-a-cms.tsx";
import PictureAndQuoteExample from "./examples/picture-and-quote.tsx";
import WordsExample from "./examples/words.tsx";
import { ArticleText } from "./index.ts";

const met = "The Metropolitan Museum of Art";

const meta = {
  title: "Components/ArticleText",
  component: ArticleText,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ArticleText>;

export default meta;
type Story = StoryObj<typeof meta>;

const opening = (
  <>
    <p>
      Look at the wave for long enough and you stop seeing water. You see blue: a deep, slightly green blue, laid down
      in two or three strengths, with the paper left bare for foam. It is so much a part of the picture that it is easy
      to forget how new it was.
    </p>
    <p>
      The pigment is <a href="#pigment">Prussian blue</a>. It was first made by accident in Berlin, in the early years
      of the eighteenth century, by a colour maker who was trying to produce a red. It was stronger than indigo and far
      cheaper than the blue ground from lapis lazuli.
    </p>
    <h2>A colour that kept its strength</h2>
    <p>
      Japanese printers already had blues. Dayflower gave a soft, clear tone that light and damp soon spoiled. Indigo
      lasted longer, but it was hard to print in a deep and even layer. The imported pigment did both jobs. It held its
      strength, and it could be thinned to a pale wash without turning grey.
    </p>
  </>
);

const byline = (
  <Byline authors={<a href="#ines">Ines Calloway</a>} date="18 December 2026">
    <p>
      <StoryLabel block="blue">Printmaking</StoryLabel>
    </p>
    <div>
      <Button>Save</Button> <Button>Share</Button>
    </div>
  </Byline>
);

export const Basic: Story = { render: () => <ArticleText>{opening}</ArticleText> };

export const WithAside: Story = { render: () => <ArticleText aside={byline}>{opening}</ArticleText> };

export const WithATallAside: Story = {
  render: () => (
    <ArticleText
      aside={
        <>
          {byline}
          <p style={{ marginTop: 24 }}>
            Prussian blue is made of iron and carbon. It is not a dye but a solid powder, which is mixed with water and
            a little rice paste, and brushed on to the block. The printer lays damp paper on top and rubs the back of it
            with a flat pad. For a pale sky, most of the colour is wiped away first with a wet cloth.
          </p>
        </>
      }
    >
      <p>Look at the wave for long enough and you stop seeing water.</p>
      <PullQuote block="blue">The blue is what made the distance possible.</PullQuote>
      <p>Others followed quickly.</p>
    </ArticleText>
  ),
};

const everyElement = (
  <>
    <p>
      A paragraph with <a href="#place">a link to a place</a>, <strong>strong words</strong>, <em>a stressed word</em>,
      the title <i>Thirty-six Views of Mount Fuji</i>, <mark>marked words</mark>, a note<sup>1</sup>, H<sub>2</sub>O,{" "}
      <code>--np-text-reading</code> and <small>small words</small>. The lines keep the same distance, whatever stands
      in them.
    </p>
    <h2>A heading for a part</h2>
    <h3>A smaller heading, right below it</h3>
    <p>Printers used blue for three things:</p>
    <ul>
      <li>rivers and the sea</li>
      <li>
        skies
        <ul>
          <li>in the evening</li>
          <li>in rain, which is printed as fine dark lines over a river of graded blue</li>
        </ul>
      </li>
      <li>the outline of nearly everything else</li>
    </ul>
    <h4>In this order</h4>
    <ol>
      <li>Cut the block.</li>
      <li>Mix the colour.</li>
      <li>Rub the paper from the back.</li>
    </ol>
    <blockquote>
      <p>It held its strength, and it could be thinned to a pale wash without turning grey.</p>
      <footer>Marc Oyelaran, printer</footer>
    </blockquote>
    <p>A quotation is part of the story. For words that should stand out, use a pull quote.</p>
    <hr />
    <p>That was a break: three small squares, where the story changes its subject.</p>
    <dl>
      <dt>Dayflower</dt>
      <dd>A clear blue that light soon spoils.</dd>
      <dt>Indigo</dt>
      <dd>A plant dye. It lasts, but it is hard to print evenly.</dd>
    </dl>
    {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area needs focus */}
    <table tabIndex={0}>
      <caption>Three blues, and when printers used them</caption>
      <thead>
        <tr>
          <th scope="col">Blue</th>
          <th scope="col">Made from</th>
          <th scope="col">Used from</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Dayflower</th>
          <td>Petals</td>
          <td>About 1740</td>
        </tr>
        <tr>
          <th scope="row">Indigo</th>
          <td>Leaves</td>
          <td>About 1770</td>
        </tr>
        <tr>
          <th scope="row">Prussian blue</th>
          <td>Iron</td>
          <td>About 1830</td>
        </tr>
      </tbody>
    </table>
    {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area needs focus */}
    <pre tabIndex={0}>
      <code>{`.sky {
  background: var(--prussian-blue);
  /* This line is too long for the page, so it scrolls inside its own box. */
}`}</code>
    </pre>
    <figure>
      <img src={rainBridge} width={1000} height={1494} alt="People hurry across a wooden bridge in heavy rain." />
      <figcaption>A plain figure, without the Figure component. Utagawa Hiroshige, {met}</figcaption>
    </figure>
    <p>The last paragraph.</p>
  </>
);

export const EveryElement: Story = { render: () => <ArticleText aside={byline}>{everyElement}</ArticleText> };

export const WithFigureAndPullQuote: Story = {
  render: () => (
    <ArticleText aside={byline}>
      {opening}
      <PullQuote block="blue">The blue is what made the distance possible.</PullQuote>
      <p>
        That series was <i>Thirty-six Views of Mount Fuji</i>. The darkest blue sits in the hollow of the wave and the
        lightest runs along its back.
      </p>
      <Figure caption="Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857." credit={`Utagawa Hiroshige, ${met}`}>
        <img
          src={rainBridge}
          width={1000}
          height={1494}
          alt="People under hats and umbrellas hurry across a wooden bridge in heavy rain."
        />
      </Figure>
      <p>Others followed quickly. Utagawa Hiroshige used the same pigment for rivers, evening skies and rain.</p>
      <Figure
        width="full"
        caption="Under the Wave off Kanagawa, about 1830 to 1832."
        credit={`Katsushika Hokusai, ${met}`}
      >
        <img
          src={wave}
          width={1600}
          height={1076}
          alt="A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance."
        />
      </Figure>
      <h2>After the wave</h2>
      <p>The trade ran the other way too.</p>
    </ArticleText>
  ),
};

export const SmallPictureAndQuote: Story = { render: () => <PictureAndQuoteExample /> };
export const Break: Story = { render: () => <BreakExample /> };
export const FromACms: Story = { render: () => <FromACmsExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <ArticleText aside="Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz">
        <h2>Donaudampfschifffahrtsgesellschaft</h2>
        <p>
          Read <a href="#long">https://example.com/stories/printmaking/2026/the-blue-that-came-from-berlin</a>, or{" "}
          <code>packages/react/src/article-text/article-text.stories.tsx</code>.
        </p>
        <ul>
          <li>Donaudampfschifffahrtsgesellschaftskapitän</li>
        </ul>
      </ArticleText>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar">
      <ArticleText aside="١٨ ديسمبر ٢٠٢٦">
        <p>
          انظر إلى الموجة طويلاً ولن ترى الماء. سترى <a href="#blue">الأزرق</a>.
        </p>
        <ul>
          <li>الأنهار</li>
          <li>سماء المساء</li>
        </ul>
        <PullQuote block="blue">الأزرق هو ما جعل المسافة ممكنة.</PullQuote>
        <blockquote>لم يتحول إلى الرمادي.</blockquote>
      </ArticleText>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ marginInline: "calc(-1 * var(--np-layout-margin))" }}>
          <ArticleText aside={place}>
            <h2>After the wave</h2>
            <p>
              <a href="#rest">The first link</a>, one under{" "}
              <a href="#hover" className="is-hover">
                the mouse
              </a>
              , one with{" "}
              <a href="#focus" className="is-focus">
                focus
              </a>
              , one{" "}
              <a href="#pressed" className="is-pressed">
                pressed
              </a>
              , and one with{" "}
              <a href="#both" className="is-hover is-focus">
                both
              </a>
              . Some <strong>strong</strong> and <mark>marked</mark> words.
            </p>
            <ul>
              <li>rivers</li>
              <li>evening skies</li>
            </ul>
            <blockquote>It never turned grey.</blockquote>
            <hr />
            <table>
              <tbody>
                <tr>
                  <th scope="row">Indigo</th>
                  <td>Leaves</td>
                </tr>
                <tr>
                  <th scope="row">Prussian blue</th>
                  <td>Iron</td>
                </tr>
              </tbody>
            </table>
            <pre>
              <code>--np-text-reading</code>
            </pre>
          </ArticleText>
        </div>
      )}
    </EveryLook>
  ),
};

export const Words: Story = { render: () => <WordsExample /> };
export const Aside: Story = { render: () => <AsideExample /> };
