const MEXICO_CITY_DATE = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Mexico_City",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function getMexicoCityDate(now: Date) {
  const parts = Object.fromEntries(
    MEXICO_CITY_DATE.formatToParts(now).map(({ type, value }) => [type, value]),
  );

  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
  };
}

export function getUnlockedDay(now = new Date()) {
  const { year, month, day } = getMexicoCityDate(now);

  if (year > 2026 || (year === 2026 && month > 12)) return 25;
  if (year < 2026 || (year === 2026 && month < 12)) return 0;
  return Math.min(day, 25);
}
