import type { MDXComponents } from "mdx/types";
import { Button } from "newsprint-ui";
import { Code, mdxComponents } from "../mdx.tsx";
import { PageFrame } from "../page-frame.tsx";
import AddLibraryText from "./add-library.mdx";
import { Commands } from "./commands.tsx";
import article from "./first-article.tsx?raw";
import NextStepsText from "./next-steps.mdx";
import styles from "./styles.css?raw";

const textParts = { ...mdxComponents, Commands };

const FileCode = ({
  file,
  source,
}: {
  file?: string;
  source: string;
}) => (
  <Code file={file}>
    <code>{source.trim()}</code>
  </Code>
);

/** What the guides for each framework share. */
export const guideParts: MDXComponents = {
  Commands,
  Styles: ({ file }: { file?: string }) => (
    <FileCode file={file} source={styles} />
  ),
  Article: ({ file }: { file?: string }) => (
    <FileCode file={file} source={article} />
  ),
  AddLibrary: () => <AddLibraryText components={textParts} />,
  NextSteps: () => <NextStepsText components={textParts} />,
  FirstArticleFrame: () => (
    <PageFrame path="/start" name="Your first article" />
  ),
  Result: () => (
    <div className="result">
      <Button variant="main">Subscribe</Button>
    </div>
  ),
};
