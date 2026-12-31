/** What the playground tells its preview. */
export interface CodeMessage {
  kind: "code";
  code: string;
  /** Where the example is from, so that "./art.ts" is found. */
  folder: string;
}

/** What the preview tells the playground. Without a problem, the code works. */
export type PreviewMessage = { kind: "ready" } | { kind: "result"; problem?: string };
