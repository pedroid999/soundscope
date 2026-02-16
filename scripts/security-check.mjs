import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";

const requiredFiles = [
  "apps/web/src/config/env.ts",
  "apps/api/src/config/env.ts",
  "packages/contracts/src/schemas/error-envelope.ts"
];

for (const file of requiredFiles) {
  try {
    await access(file, constants.F_OK);
  } catch {
    console.error(`Security check failed: required file missing -> ${file}`);
    process.exit(1);
  }
}

const gitignore = await readFile(".gitignore", "utf8");
if (!gitignore.includes(".env")) {
  console.error("Security check failed: .env must be ignored in .gitignore");
  process.exit(1);
}

console.log("Security checks passed.");
