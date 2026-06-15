// Finaliza el build CJS: marca dist/cjs como CommonJS y renombra las
// declaraciones .d.ts -> .d.cts para que la condición "require" del exports
// map tenga tipos propios (TS las exige distintas de las ESM).
import { readdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cjsDir = "dist/cjs";

writeFileSync(join(cjsDir, "package.json"), JSON.stringify({ type: "commonjs" }) + "\n");

// Renombra las declaraciones .d.ts -> .d.cts. Las referencias internas entre
// declaraciones de este paquete no llevan extensión, así que el renombrado basta.
for (const file of readdirSync(cjsDir)) {
  if (!file.endsWith(".d.ts")) continue;
  renameSync(join(cjsDir, file), join(cjsDir, file.replace(/\.d\.ts$/, ".d.cts")));
}

console.log("dist/cjs finalizado (package.json commonjs + .d.cts).");
