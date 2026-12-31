import { cp, copyFile, mkdir, readFile, rm } from "node:fs/promises";
import { build } from "esbuild";

const output = "dist/vercel";
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp("public", output, { recursive: true });
await copyFile("index.html", output + "/index.html");
await copyFile("app/globals.css", output + "/game.css");

await build({
  stdin: {
    contents: (await readFile("app/page.tsx", "utf8")) +
      '\nimport {createRoot} from "react-dom/client";createRoot(document.getElementById("root")).render(<Game/>);',
    loader: "tsx",
    resolveDir: process.cwd() + "/app",
  },
  jsx: "automatic",
  bundle: true,
  minify: true,
  legalComments: "eof",
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_GAME_API": JSON.stringify(
      "https://reality-check-tim-8j.silkendune8.chatgpt.site/api/play"
    ),
  },
  outfile: output + "/game.js",
});
