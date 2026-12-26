import { ArticleText } from "newsprint-ui";

const fromYourCms = `
  <h2>A kept colour</h2>
  <p>Indigo lasted, but it was <em>hard</em> to print.</p>
  <blockquote><p>It never turned grey.</p></blockquote>
`;

export default function FromACms() {
  return (
    <ArticleText
      // biome-ignore lint/security/noDangerouslySetInnerHtml: clean HTML from your CMS
      dangerouslySetInnerHTML={{ __html: fromYourCms }}
    />
  );
}
