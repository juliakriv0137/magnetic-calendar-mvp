"use client";

import { ChangeEvent, ReactNode, useMemo, useState } from "react";
import { CalendarDesign, ImportantDate } from "@/lib/types";
import { fonts, palettes, presets, sizes } from "@/lib/defaults";
import { getMonthName } from "@/lib/calendar";

export type EditorSection =
  | "content"
  | "layout"
  | "style"
  | "photo"
  | "dates"
  | "export";

type Props = {
  design: CalendarDesign;
  setDesign: (design: CalendarDesign) => void;
  activeSection: EditorSection;
  setActiveSection: (section: EditorSection) => void;
};

export function Customizer({
  design,
  setDesign,
  activeSection,
  setActiveSection
}: Props) {
  const [photoError, setPhotoError] = useState("");

  const monthOptions = useMemo(() => {
    return Array.from({ length: 12 }).map((_, index) => ({
      value: index,
      label: getMonthName(index, design.locale)
    }));
  }, [design.locale]);

  function update<K extends keyof CalendarDesign>(
    key: K,
    value: CalendarDesign[K]
  ) {
    setDesign({ ...design, [key]: value });
  }

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError("");

    if (file.size > 10 * 1024 * 1024) {
      setPhotoError("Фото слишком большое. Максимум 10 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => update("photoDataUrl", String(reader.result));
    reader.readAsDataURL(file);
  }

  function updateImportantDate(id: string, patch: Partial<ImportantDate>) {
    update(
      "importantDates",
      design.importantDates.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    );
  }

  function removeImportantDate(id: string) {
    update(
      "importantDates",
      design.importantDates.filter((item) => item.id !== id)
    );
  }

  function addImportantDate() {
    const nextDate: ImportantDate = {
      id: crypto.randomUUID(),
      date: `${design.year}-${String(design.month + 1).padStart(2, "0")}-01`,
      label: "Новое событие",
      color: design.accentColor,
      emoji: "⭐",
      note: ""
    };

    update("importantDates", [...design.importantDates, nextDate]);
  }

  return (
    <aside className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-black">Настройки</h2>
        <p className="text-xs text-slate-500">Все параметры конструктора</p>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <Tab
          label="Контент"
          id="content"
          active={activeSection}
          setActive={setActiveSection}
        />
        <Tab
          label="Макет"
          id="layout"
          active={activeSection}
          setActive={setActiveSection}
        />
        <Tab
          label="Стиль"
          id="style"
          active={activeSection}
          setActive={setActiveSection}
        />
        <Tab
          label="Фото"
          id="photo"
          active={activeSection}
          setActive={setActiveSection}
        />
        <Tab
          label="Даты"
          id="dates"
          active={activeSection}
          setActive={setActiveSection}
        />
        <Tab
          label="Экспорт"
          id="export"
          active={activeSection}
          setActive={setActiveSection}
        />
      </div>

      <div className="space-y-4">
        {activeSection === "content" && (
          <Panel title="Контент">
            <Field label="Заголовок">
              <input
                value={design.familyName}
                onChange={(e) => update("familyName", e.target.value)}
                placeholder="Например: Семейный календарь"
                className="input"
              />
            </Field>

            <Field label="Описание">
              <textarea
                value={design.subtitle}
                onChange={(e) => update("subtitle", e.target.value)}
                placeholder="Если оставить пустым, описание не появится"
                rows={3}
                className="input"
              />
            </Field>

            <div className="grid grid-cols-2 gap-2">
              <Field label="Язык">
                <select
                  value={design.locale}
                  onChange={(e) =>
                    update("locale", e.target.value as CalendarDesign["locale"])
                  }
                  className="input"
                >
                  <option value="ru-RU">Русский</option>
                  <option value="en-US">English</option>
                </select>
              </Field>

              <Field label="Год">
                <input
                  type="number"
                  value={design.year}
                  onChange={(e) => update("year", Number(e.target.value))}
                  className="input"
                />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Field label="Режим">
                <select
                  value={design.mode}
                  onChange={(e) =>
                    update("mode", e.target.value as CalendarDesign["mode"])
                  }
                  className="input"
                >
                  <option value="month">1 месяц</option>
                  <option value="year">12 месяцев</option>
                </select>
              </Field>

              <Field label="Месяц">
                <select
                  value={design.month}
                  onChange={(e) => update("month", Number(e.target.value))}
                  className="input"
                >
                  {monthOptions.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Начало недели">
              <select
                value={design.weekStart}
                onChange={(e) =>
                  update(
                    "weekStart",
                    e.target.value as CalendarDesign["weekStart"]
                  )
                }
                className="input"
              >
                <option value="monday">Понедельник</option>
                <option value="sunday">Воскресенье</option>
              </select>
            </Field>
          </Panel>
        )}

        {activeSection === "layout" && (
          <Panel title="Макет">
            <div className="grid grid-cols-2 gap-2">
              <Field label="Размер">
                <select
                  value={design.size}
                  onChange={(e) =>
                    update("size", e.target.value as CalendarDesign["size"])
                  }
                  className="input"
                >
                  {sizes.map((size) => (
                    <option key={size}>{size}</option>
                  ))}
                </select>
              </Field>

              <Field label="Ориентация">
                <select
                  value={design.orientation}
                  onChange={(e) =>
                    update(
                      "orientation",
                      e.target.value as CalendarDesign["orientation"]
                    )
                  }
                  className="input"
                >
                  <option value="horizontal">Горизонтальная</option>
                  <option value="vertical">Вертикальная</option>
                </select>
              </Field>
            </div>

            <Field label={`Скругление: ${design.cornerRadius}px`}>
              <input
                type="range"
                min={0}
                max={60}
                value={design.cornerRadius}
                onChange={(e) =>
                  update("cornerRadius", Number(e.target.value))
                }
                className="w-full"
              />
            </Field>

            <Field label="Тень">
              <select
                value={design.shadowStyle}
                onChange={(e) =>
                  update(
                    "shadowStyle",
                    e.target.value as CalendarDesign["shadowStyle"]
                  )
                }
                className="input"
              >
                <option value="none">Без тени</option>
                <option value="soft">Мягкая</option>
                <option value="strong">Сильная</option>
              </select>
            </Field>

            <Field label="Стиль сетки">
              <select
                value={design.gridStyle}
                onChange={(e) =>
                  update(
                    "gridStyle",
                    e.target.value as CalendarDesign["gridStyle"]
                  )
                }
                className="input"
              >
                <option value="soft">Мягкая</option>
                <option value="clean">Чистая</option>
                <option value="bold">Жирная</option>
              </select>
            </Field>
          </Panel>
        )}

        {activeSection === "style" && (
          <Panel title="Стиль">
            <div className="grid grid-cols-2 gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    setDesign({
                      ...design,
                      backgroundColor: preset.backgroundColor,
                      accentColor: preset.accentColor,
                      textColor: preset.textColor,
                      font: preset.font,
                      headerLayout: preset.headerLayout,
                      gridStyle: preset.gridStyle
                    })
                  }
                  className="rounded-xl border border-slate-200 p-2 text-left text-xs font-black hover:border-orange-500"
                >
                  {preset.title}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {palettes.map((palette) => (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() =>
                    setDesign({
                      ...design,
                      backgroundColor: palette.backgroundColor,
                      accentColor: palette.accentColor,
                      textColor: palette.textColor
                    })
                  }
                  className="rounded-xl border border-slate-200 p-2 text-left"
                >
                  <div className="flex gap-1">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ background: palette.backgroundColor }}
                    />
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ background: palette.accentColor }}
                    />
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ background: palette.textColor }}
                    />
                  </div>
                  <div className="mt-1 text-xs font-black">
                    {palette.title}
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <Field label="Фон">
                <input
                  type="color"
                  value={design.backgroundColor}
                  onChange={(e) => update("backgroundColor", e.target.value)}
                  className="h-10 w-full"
                />
              </Field>

              <Field label="Акцент">
                <input
                  type="color"
                  value={design.accentColor}
                  onChange={(e) => update("accentColor", e.target.value)}
                  className="h-10 w-full"
                />
              </Field>

              <Field label="Текст">
                <input
                  type="color"
                  value={design.textColor}
                  onChange={(e) => update("textColor", e.target.value)}
                  className="h-10 w-full"
                />
              </Field>
            </div>

            <Field label="Шрифт">
              <select
                value={design.font}
                onChange={(e) =>
                  update("font", e.target.value as CalendarDesign["font"])
                }
                className="input"
              >
                {fonts.map((font) => (
                  <option key={font}>{font}</option>
                ))}
              </select>
            </Field>

            <Field label="Фон превью">
              <select
                value={design.backgroundMode}
                onChange={(e) =>
                  update(
                    "backgroundMode",
                    e.target.value as CalendarDesign["backgroundMode"]
                  )
                }
                className="input"
              >
                <option value="plain">Обычный</option>
                <option value="fridge">Холодильник</option>
              </select>
            </Field>
          </Panel>
        )}

        {activeSection === "photo" && (
          <Panel title="Фото">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="w-full text-sm"
            />

            {photoError && (
              <p className="text-xs font-bold text-red-600">{photoError}</p>
            )}

            <Field label="Расположение">
              <select
                value={design.headerLayout}
                onChange={(e) =>
                  update(
                    "headerLayout",
                    e.target.value as CalendarDesign["headerLayout"]
                  )
                }
                className="input"
              >
                <option value="photo-right">Фото справа</option>
                <option value="photo-left">Фото слева</option>
                <option value="photo-top">Фото сверху</option>
                <option value="photo-background">Фото на фоне</option>
                <option value="no-photo">Без фото</option>
              </select>
            </Field>

            <Field label="Заполнение">
              <select
                value={design.photoFit}
                onChange={(e) =>
                  update("photoFit", e.target.value as CalendarDesign["photoFit"])
                }
                className="input"
              >
                <option value="cover">Заполнить</option>
                <option value="contain">Показать целиком</option>
              </select>
            </Field>

            <Range
              label="Масштаб"
              value={design.photoScale}
              min={50}
              max={220}
              onChange={(v) => update("photoScale", v)}
              suffix="%"
            />

            <Range
              label="Позиция X"
              value={design.photoPositionX}
              min={0}
              max={100}
              onChange={(v) => update("photoPositionX", v)}
              suffix="%"
            />

            <Range
              label="Позиция Y"
              value={design.photoPositionY}
              min={0}
              max={100}
              onChange={(v) => update("photoPositionY", v)}
              suffix="%"
            />

            <Range
              label="Прозрачность"
              value={design.photoOpacity}
              min={10}
              max={100}
              onChange={(v) => update("photoOpacity", v)}
              suffix="%"
            />

            {design.photoDataUrl && (
              <button
                type="button"
                onClick={() => update("photoDataUrl", "")}
                className="w-full rounded-xl bg-red-50 px-3 py-2 text-sm font-black text-red-600"
              >
                Удалить фото
              </button>
            )}
          </Panel>
        )}

{activeSection === "dates" && (
  <Panel title="Важные даты">
    <button
      type="button"
      onClick={addImportantDate}
      className="w-full rounded-xl bg-slate-900 px-3 py-2 text-sm font-black text-white"
    >
      Добавить дату
    </button>

    <Field label="Стиль событий">
      <select
        value={design.eventStyle}
        onChange={(e) =>
          update("eventStyle", e.target.value as CalendarDesign["eventStyle"])
        }
        className="input"
      >
        <option value="marker">Обводка фломастером</option>
        <option value="big-number">Крупная цветная цифра</option>
        <option value="filled-cell">Закрашенная клетка</option>
        <option value="corner-ribbon">Цветной уголок</option>
        <option value="emoji-only">Только иконка</option>
        <option value="filled">Плашка с текстом</option>
        <option value="outline">Плашка с обводкой</option>
        <option value="dot">Точка</option>
        <option value="underline">Подчёркивание</option>
      </select>
    </Field>

    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
      <div className="mb-3 text-xs font-black text-slate-700">
        Настройки отображения событий
      </div>

      <Range
        label="Размер события"
        value={design.eventSize}
        min={60}
        max={180}
        onChange={(v) => update("eventSize", v)}
        suffix="%"
      />

      <Range
        label="Толщина линии"
        value={design.eventStrokeWidth}
        min={1}
        max={10}
        onChange={(v) => update("eventStrokeWidth", v)}
        suffix="px"
      />

      <Range
        label="Прозрачность"
        value={design.eventOpacity}
        min={10}
        max={100}
        onChange={(v) => update("eventOpacity", v)}
        suffix="%"
      />

      <Range
        label="Поворот"
        value={design.eventRotation}
        min={-25}
        max={25}
        onChange={(v) => update("eventRotation", v)}
        suffix="°"
      />

      <Range
        label="Размер emoji"
        value={design.eventEmojiSize}
        min={60}
        max={180}
        onChange={(v) => update("eventEmojiSize", v)}
        suffix="%"
      />

      <label className="mt-3 flex items-center gap-2 text-xs font-bold">
        <input
          type="checkbox"
          checked={design.showEventLabel}
          onChange={(e) => update("showEventLabel", e.target.checked)}
        />
        Показывать название события
      </label>

      <label className="mt-2 flex items-center gap-2 text-xs font-bold">
        <input
          type="checkbox"
          checked={design.showEventNotes}
          onChange={(e) => update("showEventNotes", e.target.checked)}
        />
        Показывать заметки
      </label>
    </div>

    {design.importantDates.map((event) => (
      <div key={event.id} className="rounded-xl border border-slate-200 p-2">
        <div className="grid grid-cols-[48px_1fr_48px] gap-2">
          <input
            value={event.emoji || ""}
            onChange={(e) =>
              updateImportantDate(event.id, { emoji: e.target.value })
            }
            className="rounded-lg border border-slate-200 px-2 py-1 text-sm"
          />

          <input
            type="date"
            value={event.date}
            onChange={(e) =>
              updateImportantDate(event.id, { date: e.target.value })
            }
            className="rounded-lg border border-slate-200 px-2 py-1 text-sm"
          />

          <button
            type="button"
            onClick={() => removeImportantDate(event.id)}
            className="rounded-lg bg-red-50 text-xs font-black text-red-600"
          >
            Del
          </button>
        </div>

        <input
          value={event.label}
          onChange={(e) =>
            updateImportantDate(event.id, { label: e.target.value })
          }
          placeholder="Название события"
          className="mt-2 w-full rounded-lg border border-slate-200 px-2 py-1 text-sm"
        />

        <textarea
          value={event.note || ""}
          onChange={(e) =>
            updateImportantDate(event.id, { note: e.target.value })
          }
          placeholder="Заметка"
          rows={2}
          className="mt-2 w-full rounded-lg border border-slate-200 px-2 py-1 text-sm"
        />

        <input
          type="color"
          value={event.color}
          onChange={(e) =>
            updateImportantDate(event.id, { color: e.target.value })
          }
          className="mt-2 h-8 w-full"
        />
      </div>
    ))}
  </Panel>
)}

        {activeSection === "export" && (
          <Panel title="Экспорт">
            <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
              Здесь позже будет отдельная логика: PDF, PNG, оформление заказа и
              сохранение проекта.
            </p>
          </Panel>
        )}
      </div>

      <style jsx global>{`
        .input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgb(226 232 240);
          padding: 8px 12px;
          font-size: 14px;
        }
      `}</style>
    </aside>
  );
}

function Tab({
  label,
  id,
  active,
  setActive
}: {
  label: string;
  id: EditorSection;
  active: EditorSection;
  setActive: (id: EditorSection) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => setActive(id)}
      className={`rounded-xl px-3 py-2 text-sm font-black ${
        active === id
          ? "bg-slate-900 text-white"
          : "bg-slate-100 text-slate-700"
      }`}
    >
      {label}
    </button>
  );
}

function Panel({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 p-3">
      <h3 className="text-sm font-black">{title}</h3>
      {children}
    </div>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-xs font-bold text-slate-700">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Range({
  label,
  value,
  min,
  max,
  suffix,
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-xs font-bold text-slate-700">
      {label}: {value}
      {suffix}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full"
      />
    </label>
  );
}