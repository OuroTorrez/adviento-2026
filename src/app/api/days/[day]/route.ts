import { getAdventDay, hasAdventContent } from "@/data/advent-days";
import { isAdventDayUnlocked, jsonNoStore, parseAdventDay } from "@/lib/advent-server";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ day: string }> }) {
  const { day: rawDay } = await params;
  const day = parseAdventDay(rawDay);
  if (day === null) return jsonNoStore({ error: "invalid_day" }, 400);
  if (!isAdventDayUnlocked(day)) return jsonNoStore({ error: "locked" }, 423);

  const entry = getAdventDay(day);
  if (!entry || !hasAdventContent(entry)) return jsonNoStore({ error: "content_missing" }, 404);

  return jsonNoStore({
    day,
    title: entry.title?.trim() || `Día ${day}`,
    letter: entry.letter?.trim() || "",
    photoAlt: entry.photoAlt?.trim() || `Foto del día ${day}`,
    hasPhoto: Boolean(entry.photo),
  });
}
