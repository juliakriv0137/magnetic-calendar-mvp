export type CalendarSize = "A4" | "A3" | "Family Large";

export type CalendarFont =
  | "Inter"
  | "Georgia"
  | "Courier New"
  | "Trebuchet MS";

export type CalendarLocale = "ru-RU" | "en-US";

export type WeekStart = "monday" | "sunday";

export type CalendarMode = "month" | "year";

export type CalendarOrientation = "vertical" | "horizontal";

export type EventStyle =
  | "filled"
  | "outline"
  | "dot"
  | "underline"
  | "marker"
  | "big-number"
  | "filled-cell"
  | "corner-ribbon"
  | "emoji-only";

export type HeaderLayout =
  | "photo-right"
  | "photo-left"
  | "photo-top"
  | "photo-background"
  | "no-photo";

export type GridStyle = "soft" | "clean" | "bold";

export type ShadowStyle = "none" | "soft" | "strong";

export type BackgroundMode = "plain" | "fridge";

export type PhotoFit = "cover" | "contain";

export type ImportantDate = {
  id: string;
  date: string;
  label: string;
  color: string;
  emoji?: string;
  note?: string;
};

export type CalendarDesign = {
  familyName: string;
  subtitle: string;

  size: CalendarSize;
  mode: CalendarMode;
  orientation: CalendarOrientation;

  eventStyle: EventStyle;
  eventSize: number;
  eventStrokeWidth: number;
  eventOpacity: number;
  eventRotation: number;
  eventEmojiSize: number;
  showEventLabel: boolean;

  headerLayout: HeaderLayout;
  gridStyle: GridStyle;
  shadowStyle: ShadowStyle;
  backgroundMode: BackgroundMode;

  photoFit: PhotoFit;
  photoScale: number;
  photoPositionX: number;
  photoPositionY: number;
  photoOpacity: number;

  showEventNotes: boolean;
  cornerRadius: number;

  month: number;
  year: number;

  locale: CalendarLocale;
  weekStart: WeekStart;

  backgroundColor: string;
  accentColor: string;
  textColor: string;

  font: CalendarFont;

  photoDataUrl: string;

  importantDates: ImportantDate[];
};

export type Order = {
  id: string;
  createdAt: string;

  customerName: string;
  email: string;
  phone: string;
  address: string;

  quantity: number;
  unitPrice: number;
  totalPrice: number;

  status: "new" | "in_progress" | "printed" | "shipped";

  design: CalendarDesign;
};