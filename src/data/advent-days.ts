import "server-only";

export type AdventDay = {
  day: number;
  title?: string;
  letter?: string;
  photo?: string;
  photoAlt?: string;
};

const adventDays: AdventDay[] = [
  { day: 1 },
  { day: 2 },
  { day: 3 },
  { day: 4 },
  { day: 5 },
  { day: 6 },
  { day: 7 },
  { day: 8 },
  { day: 9 },
  { day: 10 },
  { day: 11 },
  { day: 12 },
  { day: 13 },
  { day: 14 },
  { day: 15 },
  { day: 16 },
  { day: 17 },
  { day: 18 },
  { day: 19 },
  { day: 20 },
  { day: 21 },
  { day: 22 },
  { day: 23 },
  { day: 24 },
  { day: 25 },
];

export function getAdventDay(day: number) {
  const entry = adventDays[day - 1];
  return entry?.day === day ? entry : undefined;
}

export function hasAdventContent(entry: AdventDay | undefined) {
  return Boolean(entry?.title?.trim() || entry?.letter?.trim() || entry?.photo);
}
