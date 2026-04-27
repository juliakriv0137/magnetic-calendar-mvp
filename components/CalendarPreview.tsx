import { CSSProperties } from "react";
import { CalendarDesign, ImportantDate } from "@/lib/types";
import {
  buildCalendarDays,
  getMonthName,
  getWeekdays,
  toIsoDate
} from "@/lib/calendar";
import { EditorSection } from "@/components/Customizer";

type Props = {
  design: CalendarDesign;
  onDayClick?: (date: string) => void;
  onSelectSection?: (section: EditorSection) => void;
};

function getPaperSize(design: CalendarDesign) {
  const vertical = design.orientation === "vertical";

  if (design.size === "A4") {
    return vertical
      ? { width: 794, height: 1123 }
      : { width: 1123, height: 794 };
  }

  if (design.size === "A3") {
    return vertical
      ? { width: 1123, height: 1587 }
      : { width: 1587, height: 1123 };
  }

  return vertical
    ? { width: 1200, height: 1600 }
    : { width: 1600, height: 1200 };
}

function getScale(design: CalendarDesign) {
  if (design.size === "A4" && design.mode === "year") return 0.78;
  if (design.size === "A4") return 0.9;
  return 1;
}

export function CalendarPreview({
  design,
  onDayClick,
  onSelectSection
}: Props) {
  const paper = getPaperSize(design);
  const scale = getScale(design);

  const shadow =
    design.shadowStyle === "strong"
      ? "shadow-2xl"
      : design.shadowStyle === "soft"
      ? "shadow-xl"
      : "";

  return (
    <div className="h-[calc(100vh-108px)] overflow-auto rounded-[22px] bg-slate-100 p-8">
      <div
        className="mx-auto"
        style={{
          width: paper.width * scale,
          minWidth: paper.width * scale
        }}
      >
        <div
          id="calendar-preview"
          onClick={() => onSelectSection?.("layout")}
          className={`origin-top-left overflow-hidden border border-white ${shadow}`}
          style={{
            width: paper.width,
            height: paper.height,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            background:
              design.backgroundMode === "fridge"
                ? "linear-gradient(135deg,#f8fafc 0%,#d1d5db 45%,#f8fafc 100%)"
                : design.backgroundColor,
            color: design.textColor,
            fontFamily: design.font,
            borderRadius: design.cornerRadius
          }}
        >
          <div
            className={`${
              design.mode === "year" && design.size === "A4" ? "p-8" : "p-12"
            } flex h-full flex-col`}
          >
            {design.mode === "year" ? (
              <YearLayout
                design={design}
                onDayClick={onDayClick}
                onSelectSection={onSelectSection}
              />
            ) : (
              <MonthLayout
                design={design}
                onDayClick={onDayClick}
                onSelectSection={onSelectSection}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MonthLayout({ design, onDayClick, onSelectSection }: Props) {
  return (
    <div
    className={`grid h-full min-h-0 gap-8 ${
      design.headerLayout === "photo-top"
        ? "grid-rows-[320px_90px_minmax(0,1fr)]"
        : "grid-rows-[170px_90px_minmax(0,1fr)]"
    }`}
  >
      <Header design={design} mode="month" onSelectSection={onSelectSection} />
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelectSection?.("content");
        }}
        className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-8 overflow-hidden text-left"
      >
        <h2 className="truncate text-7xl font-black capitalize leading-none">
          {getMonthName(design.month, design.locale)}
        </h2>
        <div className="shrink-0 text-4xl font-black opacity-60">
          {design.year}
        </div>
      </button>

      <div className="min-h-0">
        <MonthGrid
          design={design}
          month={design.month}
          onDayClick={onDayClick}
        />
      </div>
    </div>
  );
}

function YearLayout({ design, onDayClick, onSelectSection }: Props) {
  const isVertical = design.orientation === "vertical";
  const isA4 = design.size === "A4";

  return (
    <div
      className={`grid h-full min-h-0 ${
        isA4
? "grid-rows-[170px_90px_minmax(0,1fr)]"
: "grid-rows-[240px_130px_minmax(0,1fr)]"
      }`}
    >
      <Header design={design} mode="year" onSelectSection={onSelectSection} />

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelectSection?.("content");
        }}
        className="flex shrink-0 flex-col items-center justify-center text-center"
      >
        <div
          className={`${
            isA4 ? "text-xs" : "text-sm"
          } font-black uppercase tracking-[0.35em] opacity-70`}
          style={{ color: design.accentColor }}
        >
          Годовой планер
        </div>
        <h2
          className={`${
            isA4 ? "text-5xl" : "text-7xl"
          } mt-1 font-black leading-none`}
        >
          {design.year}
        </h2>
      </button>

      <div
        className={`grid min-h-0 ${isA4 ? "gap-3" : "gap-5"} ${
          isVertical ? "grid-cols-2" : "grid-cols-4"
        }`}
        style={{
          gridTemplateRows: isVertical
            ? "repeat(6, minmax(0, 1fr))"
            : "repeat(3, minmax(0, 1fr))"
        }}
      >
        {Array.from({ length: 12 }).map((_, month) => (
          <MiniMonth
            key={month}
            design={design}
            month={month}
            onDayClick={onDayClick}
          />
        ))}
      </div>
    </div>
  );
}

function Header({
  design,
  mode,
  onSelectSection
}: {
  design: CalendarDesign;
  mode: "month" | "year";
  onSelectSection?: (section: EditorSection) => void;
}) {
  const isYear = mode === "year";
  const isA4Year = isYear && design.size === "A4";

  const hasTitle = design.familyName.trim().length > 0;
  const hasSubtitle = design.subtitle.trim().length > 0;

  const showPhoto = design.headerLayout !== "no-photo" && design.photoDataUrl;
  const photoAsBackground =
    design.headerLayout === "photo-background" && showPhoto;
  const photoLeft = design.headerLayout === "photo-left";
  const photoTop = design.headerLayout === "photo-top";

  const headerPadding = isA4Year ? 18 : isYear ? 24 : 32;
  const headerRadius = Math.max(16, design.cornerRadius - 10);

  const photoImage = (
    <img
      src={design.photoDataUrl}
      alt="Фото"
      className="h-full w-full"
      style={{
        objectFit: design.photoFit,
        objectPosition: `${design.photoPositionX}% ${design.photoPositionY}%`,
        transform: `scale(${design.photoScale / 100})`,
        opacity: design.photoOpacity / 100
      }}
    />
  );

  const content = (
    <div className="relative z-10 min-w-0 overflow-hidden">
      <div
        className={`${
          isA4Year ? "mb-2 h-1 w-24" : "mb-3 h-1.5 w-32"
        } rounded-full`}
        style={{ background: design.accentColor }}
      />

      {hasTitle && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelectSection?.("content");
          }}
          className={`block max-w-full truncate text-left font-black leading-none hover:opacity-70 ${
            photoTop
              ? "text-4xl"
              : isA4Year
              ? "text-2xl"
              : isYear
              ? "text-3xl"
              : "text-6xl"
          }`}
        >
          {design.familyName}
        </button>
      )}

      {hasSubtitle && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelectSection?.("content");
          }}
          className={`mt-2 block max-w-full truncate text-left opacity-70 hover:opacity-100 ${
            photoTop
              ? "text-base"
              : isA4Year
              ? "text-sm"
              : isYear
              ? "text-base"
              : "text-2xl"
          }`}
        >
          {design.subtitle}
        </button>
      )}
    </div>
  );

  if (photoTop && showPhoto && !photoAsBackground) {
    return (
      <div
        className="flex h-full min-h-0 flex-col gap-4 overflow-hidden bg-white"
        style={{
          padding: headerPadding,
          borderRadius: headerRadius
        }}
      >
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelectSection?.("photo");
          }}
          className="h-[150px] shrink-0 overflow-hidden rounded-2xl bg-white"
        >
          {photoImage}
        </button>

        <div className="min-h-0 shrink-0">
          {content}
        </div>
      </div>
    );
  }

  let gridTemplateColumns = "1fr";

  if (showPhoto && !photoAsBackground) {
    const photoSize = isA4Year ? "110px" : "170px";

    gridTemplateColumns = photoLeft
      ? `${photoSize} minmax(0, 1fr)`
      : `minmax(0, 1fr) ${photoSize}`;
  }

  const photo = showPhoto && !photoAsBackground && (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onSelectSection?.("photo");
      }}
      className="relative z-10 h-full w-full overflow-hidden rounded-2xl bg-white"
    >
      {photoImage}
    </button>
  );

  return (
    <div
      className="relative grid h-full min-h-0 items-center gap-8 overflow-hidden bg-white"
      style={{
        padding: headerPadding,
        borderRadius: headerRadius,
        gridTemplateColumns
      }}
    >
      {photoAsBackground && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelectSection?.("photo");
          }}
          className="absolute inset-0 overflow-hidden"
        >
          {photoImage}
        </button>
      )}

      {photoAsBackground && <div className="absolute inset-0 bg-white/55" />}

      {photoLeft ? (
        <>
          {photo}
          {content}
        </>
      ) : (
        <>
          {content}
          {photo}
        </>
      )}
    </div>
  );
}

function MiniMonth({
  design,
  month,
  onDayClick
}: {
  design: CalendarDesign;
  month: number;
  onDayClick?: (date: string) => void;
}) {
  const isA4Year = design.size === "A4" && design.mode === "year";

  return (
    <div
      className={`grid h-full min-h-0 ${
        isA4Year
          ? "grid-rows-[22px_minmax(0,1fr)]"
          : "grid-rows-[28px_minmax(0,1fr)]"
      } overflow-hidden`}
    >
      <div
        className={`${
          isA4Year ? "text-lg" : "text-2xl"
        } truncate font-black capitalize leading-none`}
      >
        {getMonthName(month, design.locale)}
      </div>

      <MonthGrid
        design={design}
        month={month}
        compact
        onDayClick={onDayClick}
      />
    </div>
  );
}

function MonthGrid({
  design,
  month,
  compact = false,
  onDayClick
}: {
  design: CalendarDesign;
  month: number;
  compact?: boolean;
  onDayClick?: (date: string) => void;
}) {
  const days = buildCalendarDays(month, design.year, design.weekStart);
  const weekdays = getWeekdays(design.locale, design.weekStart);
  const rowCount = days.length / 7;
  const isA4Year = design.size === "A4" && design.mode === "year" && compact;

  const border =
    design.gridStyle === "bold"
      ? "border-black/20"
      : design.gridStyle === "clean"
      ? "border-black/10"
      : "border-black/5";

  const gridBackground =
    design.gridStyle === "clean" ? "#ffffff" : "rgba(255,255,255,0.88)";

  return (
    <div
      className={`grid h-full min-h-0 overflow-hidden border ${border}`}
      style={{
        gridTemplateRows: isA4Year
          ? "22px minmax(0,1fr)"
          : compact
          ? "28px minmax(0,1fr)"
          : "58px minmax(0,1fr)",
        borderRadius: compact
          ? Math.max(8, design.cornerRadius - 20)
          : Math.max(14, design.cornerRadius - 12),
        background: gridBackground
      }}
    >
      <div className={`grid grid-cols-7 border-b ${border}`}>
        {weekdays.map((weekday) => (
          <div
            key={weekday}
            className={`flex items-center justify-center text-center font-black uppercase ${
              isA4Year
                ? "text-[9px]"
                : compact
                ? "text-[11px]"
                : "text-lg tracking-[0.18em]"
            }`}
            style={{ color: design.accentColor }}
          >
            {weekday}
          </div>
        ))}
      </div>

      <div
        className="grid min-h-0 grid-cols-7"
        style={{
          gridTemplateRows: `repeat(${rowCount}, minmax(0, 1fr))`
        }}
      >
        {days.map((day, index) => {
          const iso = day ? toIsoDate(design.year, month, day) : "";
          const events = day
            ? design.importantDates.filter((event) => event.date === iso)
            : [];
          const mainEvent = events[0];
          const cellStyle = getCellStyle(design, mainEvent);

          return (
            <button
              key={`${month}-${day}-${index}`}
              type="button"
              disabled={!day}
              onClick={(event) => {
                event.stopPropagation();
                day && onDayClick?.(iso);
              }}
              className={`relative min-h-0 overflow-visible border-r border-t ${border} text-left hover:bg-orange-50 disabled:hover:bg-white ${
                isA4Year ? "p-1" : compact ? "p-1.5" : "p-4"
              }`}
              style={cellStyle}
            >
              {day && (
                <>
                  {mainEvent && design.eventStyle === "marker" && (
                    <MarkerCircle
                      color={mainEvent.color}
                      compact={compact}
                      isA4Year={isA4Year}
                      size={design.eventSize}
                      strokeWidth={design.eventStrokeWidth}
                      opacity={design.eventOpacity}
                      rotation={design.eventRotation}
                    />
                  )}

                  {mainEvent && design.eventStyle === "corner-ribbon" && (
                    <span
                      className="absolute right-0 top-0 z-0 h-0 w-0 border-l-[18px] border-t-[18px] border-l-transparent"
                      style={{
                        borderTopColor: mainEvent.color,
                        opacity: design.eventOpacity / 100
                      }}
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-1">
                    <span
                      className={`leading-none ${
                        mainEvent && design.eventStyle === "big-number"
                          ? isA4Year
                            ? "text-[15px] font-black"
                            : compact
                            ? "text-lg font-black"
                            : "text-4xl font-black"
                          : isA4Year
                          ? "text-[11px] font-black"
                          : compact
                          ? "text-sm font-black"
                          : "text-2xl font-black"
                      }`}
                      style={{
                        color:
                          mainEvent &&
                          (design.eventStyle === "big-number" ||
                            design.eventStyle === "filled-cell")
                            ? mainEvent.color
                            : undefined,
                        opacity:
                          mainEvent && design.eventStyle === "big-number"
                            ? design.eventOpacity / 100
                            : undefined
                      }}
                    >
                      {day}
                    </span>

                    {mainEvent && design.eventStyle === "emoji-only" && (
                      <span
                        style={{
                          fontSize: `${design.eventEmojiSize}%`,
                          opacity: design.eventOpacity / 100
                        }}
                        className={
                          isA4Year
                            ? "text-[12px]"
                            : compact
                            ? "text-sm"
                            : "text-2xl"
                        }
                      >
                        {mainEvent.emoji || "⭐"}
                      </span>
                    )}

                    {mainEvent &&
                      ![
                        "marker",
                        "filled-cell",
                        "big-number",
                        "corner-ribbon",
                        "emoji-only"
                      ].includes(design.eventStyle) && (
                        <span
                          style={{
                            fontSize: `${design.eventEmojiSize}%`,
                            opacity: design.eventOpacity / 100
                          }}
                          className={
                            isA4Year
                              ? "text-[10px]"
                              : compact
                              ? "text-xs"
                              : "text-xl"
                          }
                        >
                          {mainEvent.emoji || "•"}
                        </span>
                      )}
                  </div>

                  {![
                    "marker",
                    "filled-cell",
                    "big-number",
                    "corner-ribbon",
                    "emoji-only"
                  ].includes(design.eventStyle) && (
                    <div
                      className={`${
                        isA4Year ? "mt-0.5" : compact ? "mt-1" : "mt-3"
                      } space-y-1`}
                    >
                      {events.slice(0, compact ? 1 : 3).map((event) => (
                        <EventBadge
                          key={event.id}
                          event={event}
                          styleType={design.eventStyle}
                          compact={compact}
                          showNote={design.showEventNotes}
                          showLabel={design.showEventLabel}
                          opacity={design.eventOpacity}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function getCellStyle(
  design: CalendarDesign,
  event?: ImportantDate
): CSSProperties {
  if (!event) {
    return { background: "rgba(255,255,255,0.72)" };
  }

  if (design.eventStyle === "filled-cell") {
    return {
      background: `${event.color}22`
    };
  }

  return { background: "rgba(255,255,255,0.72)" };
}

function MarkerCircle({
  color,
  compact,
  isA4Year,
  size,
  strokeWidth,
  opacity,
  rotation
}: {
  color: string;
  compact?: boolean;
  isA4Year?: boolean;
  size: number;
  strokeWidth: number;
  opacity: number;
  rotation: number;
}) {
  const baseWidth = isA4Year ? 36 : compact ? 44 : 80;
  const baseHeight = isA4Year ? 24 : compact ? 32 : 64;

  const width = (baseWidth * size) / 100;
  const height = (baseHeight * size) / 100;

  return (
    <span
      className="pointer-events-none absolute z-0 rounded-[50%]"
      style={{
        left: isA4Year ? -1 : compact ? -2 : 3,
        top: isA4Year ? -2 : compact ? -2 : 2,
        width,
        height,
        borderWidth: strokeWidth,
        borderColor: color,
        borderStyle: "solid",
        transform: `rotate(${rotation}deg)`,
        opacity: opacity / 100
      }}
    />
  );
}

function EventBadge({
  event,
  styleType,
  compact,
  showNote,
  showLabel,
  opacity
}: {
  event: ImportantDate;
  styleType: CalendarDesign["eventStyle"];
  compact?: boolean;
  showNote?: boolean;
  showLabel: boolean;
  opacity: number;
}) {
  const label = showLabel
    ? `${event.emoji || ""} ${event.label}`.trim()
    : event.emoji || "•";

  const commonStyle: CSSProperties = {
    opacity: opacity / 100
  };

  if (compact) {
    return (
      <div
        className="flex h-5 w-5 items-center justify-center rounded-full text-[11px]"
        style={{ background: `${event.color}22`, ...commonStyle }}
      >
        {event.emoji || "•"}
      </div>
    );
  }

  if (styleType === "outline") {
    return (
      <div
        className="truncate rounded-full border bg-white px-2 py-1 text-sm font-bold"
        style={{
          borderColor: event.color,
          color: event.color,
          ...commonStyle
        }}
      >
        {label}
      </div>
    );
  }

  if (styleType === "dot") {
    return (
      <div
        className="flex items-center gap-1 truncate text-sm font-bold"
        style={commonStyle}
      >
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ background: event.color }}
        />
        {label}
      </div>
    );
  }

  if (styleType === "underline") {
    return (
      <div
        className="truncate border-b-2 text-sm font-bold"
        style={{
          borderColor: event.color,
          ...commonStyle
        }}
      >
        {label}
      </div>
    );
  }

  return (
    <div
      className="truncate rounded-full px-2 py-1 text-sm font-bold text-white"
      style={{
        background: event.color,
        ...commonStyle
      }}
    >
      {label}
      {showLabel && showNote && event.note && (
        <div className="mt-0.5 truncate text-xs font-medium opacity-80">
          {event.note}
        </div>
      )}
    </div>
  );
}