import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getAdventDay } from "@/data/advent-days";
import { getUnlockedDay } from "@/lib/advent-date";

const IMAGE_TYPES: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export function parseAdventDay(value: string) {
  if (!/^(?:[1-9]|1\d|2[0-5])$/.test(value)) return null;
  return Number(value);
}

export function isAdventDayUnlocked(day: number) {
  return day <= getUnlockedDay();
}

export async function readAdventPhoto(day: number) {
  const entry = getAdventDay(day);
  const filename = entry?.photo;
  if (!filename || path.basename(filename) !== filename) return null;

  const match = /^(0[1-9]|1\d|2[0-5])\.(avif|gif|jpe?g|png|webp)$/i.exec(filename);
  if (!match || Number(match[1]) !== day) return null;

  const extension = match[2].toLowerCase();
  const filepath = path.join(process.cwd(), "content", "advent", "photos", filename);
  try {
    return { bytes: await readFile(filepath), contentType: IMAGE_TYPES[extension] };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export function jsonNoStore(body: object, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store, max-age=0" },
  });
}
