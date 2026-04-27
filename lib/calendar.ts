import { CalendarLocale, WeekStart } from "./types";

export function getMonthName(month: number, locale: CalendarLocale) {
  return new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(2026, month, 1));
}

export function getWeekdays(locale: CalendarLocale, weekStart: WeekStart) {
  const order = weekStart === "monday" ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6];

  return order.map((day) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(2026, 5, day + 1))
  );
}

export function buildCalendarDays(month: number, year: number, weekStart: WeekStart) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  const firstWeekday = firstDay.getDay();
  const startOffset = weekStart === "monday" ? (firstWeekday + 6) % 7 : firstWeekday;

  const cells: Array<number | null> = [];

  for (let i = 0; i < startOffset; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

export function toIsoDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
