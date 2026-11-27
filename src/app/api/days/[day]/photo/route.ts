import { isAdventDayUnlocked, jsonNoStore, parseAdventDay, readAdventPhoto } from "@/lib/advent-server";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ day: string }> }) {
  const { day: rawDay } = await params;
  const day = parseAdventDay(rawDay);
  if (day === null) return jsonNoStore({ error: "invalid_day" }, 400);
  if (!isAdventDayUnlocked(day)) return jsonNoStore({ error: "locked" }, 423);

  const photo = await readAdventPhoto(day);
  if (!photo) return jsonNoStore({ error: "photo_missing" }, 404);

  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      "Content-Type": photo.contentType,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
