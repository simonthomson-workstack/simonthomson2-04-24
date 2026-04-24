import { getDb, isDatabaseConfigured } from "../lib/db";
import { whgMeetingRequests } from "../shared/schema";
import { and, sql, eq } from "drizzle-orm";

const DEFENCE_TAG_PATTERN = "%[Defence Briefing%";

async function main() {
  if (!isDatabaseConfigured()) {
    console.error("DATABASE_URL is not set. Aborting backfill.");
    process.exit(1);
  }

  const db = getDb();

  const candidates = await db
    .select({
      id: whgMeetingRequests.id,
      notes: whgMeetingRequests.notes,
      source: whgMeetingRequests.source,
    })
    .from(whgMeetingRequests)
    .where(sql`${whgMeetingRequests.notes} LIKE ${DEFENCE_TAG_PATTERN}`);

  console.log(`Found ${candidates.length} row(s) with defence-tagged notes.`);

  let updated = 0;
  for (const row of candidates) {
    const original = row.notes ?? "";
    const stripped = original
      .replace(/^\[Defence Briefing[^\]]*\]\s*/i, "")
      .trim();
    const cleanedNotes = stripped.length > 0 ? stripped : null;

    await db
      .update(whgMeetingRequests)
      .set({ source: "defence", notes: cleanedNotes })
      .where(eq(whgMeetingRequests.id, row.id));
    updated++;
    console.log(
      `  ↳ ${row.id}: source ${row.source} → defence; notes ${original.length} → ${cleanedNotes?.length ?? 0} chars`,
    );
  }

  const remaining = await db
    .select({ id: whgMeetingRequests.id })
    .from(whgMeetingRequests)
    .where(
      and(
        sql`${whgMeetingRequests.notes} LIKE ${DEFENCE_TAG_PATTERN}`,
        eq(whgMeetingRequests.source, "eveda"),
      ),
    );

  console.log(`Backfill complete. Updated ${updated} row(s).`);
  console.log(`Remaining defence-tagged rows still on 'eveda': ${remaining.length}`);

  process.exit(0);
}

main().catch((err) => {
  console.error("Backfill failed:", err);
  process.exit(1);
});
