// Puts the hotels of the Luxury tour into Sanity. Safe to run again: it adds the hotels that are
// not there yet, and on the others it only fills in what is still empty. It never changes photos
// or edits. A hotel deleted in Studio comes back, unless it is also removed from special-tours.json.
// Run with: npm run add:luxury-hotels (needs `npx sanity login` first)
import { getCliClient } from "sanity/cli";
import specialTours from "../src/content/special-tours.json";

const ID = "tour-bhutan-luxury-tour";
const dryRun = process.argv.includes("--dry-run");

async function main() {
  const hotels = specialTours.find((t) => t._id === ID)?.hotels ?? [];
  const client = getCliClient({ apiVersion: "2024-10-01" });
  // A draft holds edits that are not published yet; it needs the hotels too, or publishing it would remove them.
  const tours = await client.fetch<{ _id: string; hotels: Record<string, unknown>[] | null }[]>(
    "*[_id in $ids]{ _id, hotels }",
    { ids: [ID, `drafts.${ID}`] },
  );

  if (!tours.length) console.log("The Luxury tour is not in Sanity yet. Run: npm run import:special-tours");
  for (const tour of tours) {
    if (!tour.hotels?.length) {
      if (!dryRun) await client.patch(tour._id).set({ hotels }).commit();
      console.log(`${dryRun ? "Would add" : "Added"} ${hotels.length} hotels to ${tour._id}`);
      continue;
    }

    const added = hotels.filter((h) => !tour.hotels?.some((existing) => existing._key === h._key));
    if (added.length) {
      if (!dryRun) await client.patch(tour._id).append("hotels", added).commit();
      console.log(`${dryRun ? "Would add" : "Added"} to ${tour._id}: ${added.map((h) => h.name).join(", ")}`);
    }

    const missing: Record<string, unknown> = {};
    for (const { _key, about, features, videos } of hotels) {
      const existing = tour.hotels.find((h) => h._key === _key);
      if (!existing) continue;
      for (const [field, value] of Object.entries({ about, features, videos })) {
        if (existing[field] == null) missing[`hotels[_key=="${_key}"].${field}`] = value;
      }
    }
    const count = Object.keys(missing).length;
    if (count && !dryRun) await client.patch(tour._id).setIfMissing(missing).commit();
    console.log(count ? `${dryRun ? "Would fill in" : "Filled in"} ${count} empty fields on ${tour._id}` : `The other hotels on ${tour._id} are already complete.`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
