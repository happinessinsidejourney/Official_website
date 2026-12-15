// Copies the tours in src/content/<name>.json into Sanity, photos included, so staff can
// edit them in Studio. Tours that already exist there are left untouched.
// Run once with: npm run import:treks or npm run import:festivals
// (needs `npx sanity login` first)
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Photos stored with the website ({ src: "/treks/x.jpg" }) become uploads.
function withUploads(value) {
  if (Array.isArray(value)) return value.map(withUploads);
  if (!value || typeof value !== "object") return value;
  if (value._type === "image" && value.src) {
    const { src, ...rest } = value;
    return { ...rest, _sanityAsset: `image@${pathToFileURL(resolve("public", `.${src}`)).href}` };
  }
  return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, withUploads(v)]));
}

const name = process.argv[2];
const tours = JSON.parse(readFileSync(`src/content/${name}.json`, "utf8"));
const file = join(mkdtempSync(join(tmpdir(), `${name}-`)), `${name}.ndjson`);
writeFileSync(file, tours.map((t) => JSON.stringify(withUploads(t))).join("\n") + "\n");

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
if (process.argv.includes("--dry-run")) {
  console.log(`Would import ${tours.length} ${name} into "${dataset}" from ${file}`);
} else {
  const { status } = spawnSync("npx", ["sanity", "dataset", "import", file, dataset, "--missing"], { stdio: "inherit" });
  process.exit(status ?? 1);
}
