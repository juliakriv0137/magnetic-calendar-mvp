import { CalendarDesign } from "./types";

export const defaultDesign: CalendarDesign = {
  familyName: "Семейный календарь",
  subtitle: "",

  size: "A3",
  mode: "month",
  orientation: "horizontal",

  eventStyle: "filled",
  eventSize: 100,
  eventStrokeWidth: 4,
  eventOpacity: 100,
  eventRotation: -8,
  eventEmojiSize: 100,
  showEventLabel: true,

  headerLayout: "photo-right",
  gridStyle: "soft",
  shadowStyle: "soft",
  backgroundMode: "plain",

  photoFit: "cover",
  photoScale: 100,
  photoPositionX: 50,
  photoPositionY: 50,
  photoOpacity: 100,

  showEventNotes: true,
  cornerRadius: 28,

  month: 5,
  year: 2026,

  locale: "ru-RU",
  weekStart: "monday",

  backgroundColor: "#FFF7ED",
  accentColor: "#C2185B",
  textColor: "#1F2937",

  font: "Inter",

  photoDataUrl: "",

  importantDates: [
    {
      id: "1",
      date: "2026-05-06",
      label: "Mom's birthday",
      color: "#C2185B",
      emoji: "🎂",
      note: "Family celebration"
    }
  ]
};

export const fonts = [
  "Inter",
  "Georgia",
  "Courier New",
  "Trebuchet MS"
] as const;

export const sizes = [
  "A4",
  "A3",
  "Family Large"
] as const;

export const priceBySize = {
  A4: 19,
  A3: 29,
  "Family Large": 39
} as const;

export const palettes = [
  {
    id: "berry-cream",
    title: "Berry Cream",
    backgroundColor: "#FFF1F2",
    accentColor: "#BE123C",
    textColor: "#1F2937"
  },
  {
    id: "sage",
    title: "Sage Home",
    backgroundColor: "#F0FDF4",
    accentColor: "#15803D",
    textColor: "#14532D"
  },
  {
    id: "sand",
    title: "Soft Sand",
    backgroundColor: "#FAF3E7",
    accentColor: "#B45309",
    textColor: "#3F2F25"
  },
  {
    id: "blue-minimal",
    title: "Blue Minimal",
    backgroundColor: "#EFF6FF",
    accentColor: "#2563EB",
    textColor: "#172554"
  },
  {
    id: "lavender",
    title: "Lavender",
    backgroundColor: "#F5F3FF",
    accentColor: "#7C3AED",
    textColor: "#2E1065"
  },
  {
    id: "dark-gold",
    title: "Dark Gold",
    backgroundColor: "#111827",
    accentColor: "#F59E0B",
    textColor: "#F9FAFB"
  }
] as const;

export const presets = [
  {
    id: "warm",
    title: "Warm Family",
    backgroundColor: "#FFF7ED",
    accentColor: "#C2185B",
    textColor: "#1F2937",
    font: "Inter",
    headerLayout: "photo-right",
    gridStyle: "soft"
  },
  {
    id: "minimal",
    title: "Soft Minimal",
    backgroundColor: "#F8FAFC",
    accentColor: "#64748B",
    textColor: "#0F172A",
    font: "Inter",
    headerLayout: "photo-top",
    gridStyle: "clean"
  },
  {
    id: "kids",
    title: "Kids Bright",
    backgroundColor: "#FEF3C7",
    accentColor: "#F97316",
    textColor: "#292524",
    font: "Trebuchet MS",
    headerLayout: "photo-left",
    gridStyle: "bold"
  },
  {
    id: "gift",
    title: "Classic Gift",
    backgroundColor: "#FDF2F8",
    accentColor: "#BE185D",
    textColor: "#3B0764",
    font: "Georgia",
    headerLayout: "photo-right",
    gridStyle: "soft"
  },
  {
    id: "dark",
    title: "Dark Mood",
    backgroundColor: "#111827",
    accentColor: "#F59E0B",
    textColor: "#F9FAFB",
    font: "Inter",
    headerLayout: "no-photo",
    gridStyle: "clean"
  },
  {
    id: "boho",
    title: "Boho Beige",
    backgroundColor: "#F5EFE6",
    accentColor: "#A16207",
    textColor: "#3F2F25",
    font: "Georgia",
    headerLayout: "photo-top",
    gridStyle: "soft"
  }
] as const;