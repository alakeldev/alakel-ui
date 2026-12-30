import { execFileSync } from "node:child_process";
import { cpSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const compiler = join(
  dirname(require.resolve("typescript/package.json")),
  "bin",
  "tsc",
);

if (!existsSync("tsconfig.build.json")) {
  throw new Error("Run the build from a web package directory");
}

rmSync("dist", { recursive: true, force: true });
execFileSync(process.execPath, [compiler, "-p", "tsconfig.build.json"], {
  stdio: "inherit",
});

if (existsSync("src/styles")) {
  cpSync("src/styles", "dist/styles", { recursive: true });
  writeFileSync("dist/styles.d.ts", "export {};\n");
}
