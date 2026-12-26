import { readFile } from "node:fs/promises";
import { type PreviewServer, preview } from "vite";

/** Serves the built site as a real host does: files from their folders, and 404.html for everything else. */
export async function serveSite(): Promise<{ site: string; server: PreviewServer }> {
  const server = await preview({
    configFile: false,
    appType: "custom",
    build: { outDir: "build/client" },
    preview: { port: 4310 },
    plugins: [
      {
        name: "missing-page",
        configurePreviewServer: ({ middlewares }) => {
          return () =>
            middlewares.use(async (request, response) => {
              const page = `build/client${request.url?.split("?")[0]?.replace(/\/$/, "")}/index.html`;
              const found = await readFile(page, "utf8").catch(() => undefined);
              response.statusCode = found ? 200 : 404;
              response.setHeader("Content-Type", "text/html");
              response.end(found ?? (await readFile("build/client/404.html", "utf8")));
            });
        },
      },
    ],
  });
  return { site: server.resolvedUrls?.local[0] ?? "", server };
}
