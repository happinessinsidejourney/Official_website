// Puts the rewritten Travel Info text (src/content/travel-info.json) into Sanity.
// A section that staff have edited in Studio since the first import is left alone.
// Run with: npm run update:travel-info (needs `npx sanity login` first)
import { createHash } from "node:crypto";
import { getCliClient } from "sanity/cli";
import travelInfo from "../src/content/travel-info.json";

type Section = { _key: string; title?: string; body?: { children?: { text?: string }[] }[] };

const OLD_HEADING = "Everything You Need to Know";
// Fingerprints of our own earlier versions of each section, by `_key`. Any other text was written by staff.
const OUR_TEXT: Record<string, string[]> = {
  "2ad8aed0de5e": [
    "0b1c4032ee684eb9102e0dbec1db5be1fc105684",
    "b28ac1e550c4c6e6f016a93cb1dd356adcf81bdd"
  ],
  "6bd6f4cbf9dd": [
    "773a8916036d0709291e8f8c7cbefb7d597fd222",
    "1b97d64794f04290ee9ec9a9731a06598783377e"
  ],
  "73902e40559c": [
    "517c045a0111577ba09421985cee0124f7c84ec5",
    "8082294454f45f8ffac22a10346308515ac1d7dc"
  ],
  "bc62a2197441": [
    "fdcb7d85d6ae2409b107e29d042706439fb8b8b9",
    "858d6d74f0c7b94d6f5b1b0995c90835af1ac1c8"
  ],
  "46f233cf1a12": [
    "7e12aeb342bf7be36f0132c7165426327ddea901",
    "7d85f32c52805b66626e60e54848d1d3d3b3a6bc"
  ],
  "03db7ad1727d": [
    "6deafca8098469643dbace7bb9aede081805a87d",
    "c611b66efccbec010d2fa9e5fa9edeff508d195e"
  ],
  "9641330484c4": [
    "ca3f2d05ab7ac6250f4587b659e371a2e28b9d70",
    "ac41f8ea1f98061a8c00d77bae1a3d006111e7f5"
  ],
  "bbbf39782b52": [
    "915e75d68f04a0e2528139a64b557d4ef3c2d85e",
    "c95a1a129d1f11fccfec37d00eecc923030955b1"
  ],
  "fd760a08e5f1": [
    "c7d1f1c2771df26bddbf7df95c0707a7f22cfadb",
    "242d26cd9931d5a67d172c1cea60e933d010b64a"
  ]
};

const dryRun = process.argv.includes("--dry-run");
const fingerprint = (s: Section) =>
  createHash("sha1").update((s.body ?? []).map((b) => (b.children ?? []).map((c) => c.text ?? "").join("")).join("\n")).digest("hex");

async function main() {
  const [next] = travelInfo;
  const client = getCliClient({ apiVersion: "2024-10-01" });
  const docs = await client.fetch<{ _id: string; heading?: string; sections?: Section[] }[]>(
    "*[_id in $ids]{ _id, heading, sections }",
    { ids: [next._id, `drafts.${next._id}`] },
  );
  if (!docs.length) console.log("Travel Information is not in Sanity yet. Run: npm run import:travel-info");

  for (const doc of docs) {
    const current = doc.sections ?? [];
    const ours = next.sections as Section[];
    const kept = current.filter((s) => {
      const latest = ours.find((n) => n._key === s._key);
      return latest && fingerprint(latest) !== fingerprint(s) && !OUR_TEXT[s._key]?.includes(fingerprint(s));
    });
    const extra = current.filter((s) => !ours.some((n) => n._key === s._key));
    const sections = [...ours.map((n) => kept.find((s) => s._key === n._key) ?? n), ...extra];
    const heading = doc.heading === OLD_HEADING ? next.heading : doc.heading;
    if (!dryRun) await client.patch(doc._id).set({ heading, sections }).commit();
    console.log(`${doc._id}: ${dryRun ? "would save" : "saved"} ${sections.length} sections.`);
    if (kept.length) console.log(`Left alone because they were edited in Studio: ${kept.map((s) => s.title).join(", ")}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
