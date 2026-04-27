"use client";

import { useEffect, useState } from "react";
import { CalendarPreview } from "@/components/CalendarPreview";
import { Customizer, EditorSection } from "@/components/Customizer";
import { defaultDesign } from "@/lib/defaults";
import { CalendarDesign, ImportantDate } from "@/lib/types";

const DRAFT_KEY = "calendar_draft_v8";

type EventModalState = {
  date: string;
  emoji: string;
  label: string;
  note: string;
  color: string;
} | null;

export default function Home() {
  const [design, setDesign] = useState<CalendarDesign>(defaultDesign);
  const [loaded, setLoaded] = useState(false);
  const [eventModal, setEventModal] = useState<EventModalState>(null);
  const [settingsOpen, setSettingsOpen] = useState(true);
  const [activeSection, setActiveSection] = useState<EditorSection>("content");

  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);

    if (saved) {
      try {
        setDesign({ ...defaultDesign, ...JSON.parse(saved) });
      } catch {}
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const timeout = setTimeout(() => {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(design));
    }, 500);

    return () => clearTimeout(timeout);
  }, [design, loaded]);

  function resetDesign() {
    localStorage.removeItem(DRAFT_KEY);
    setDesign(defaultDesign);
    setActiveSection("content");
  }

  function handleDayClick(date: string) {
    setActiveSection("dates");
    setEventModal({
      date,
      emoji: "⭐",
      label: "",
      note: "",
      color: design.accentColor
    });
  }

  function saveEvent() {
    if (!eventModal || !eventModal.label.trim()) return;

    const nextEvent: ImportantDate = {
      id: crypto.randomUUID(),
      date: eventModal.date,
      label: eventModal.label.trim(),
      color: eventModal.color,
      emoji: eventModal.emoji,
      note: eventModal.note
    };

    setDesign({
      ...design,
      importantDates: [...design.importantDates, nextEvent]
    });

    setEventModal(null);
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black">Конструктор магнитного календаря</h1>
            <p className="text-xs text-slate-500">
              {design.size} · {design.orientation === "vertical" ? "вертикальный" : "горизонтальный"} · {design.mode === "year" ? "12 месяцев" : "1 месяц"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSettingsOpen((value) => !value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-black"
            >
              {settingsOpen ? "Скрыть настройки" : "Показать настройки"}
            </button>

            <button
              type="button"
              onClick={resetDesign}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-black text-white"
            >
              Сбросить
            </button>
          </div>
        </div>
      </header>

      <section
        className={`mx-auto grid max-w-[1800px] gap-4 px-4 py-4 ${
          settingsOpen ? "lg:grid-cols-[380px_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)]"
        }`}
      >
        {settingsOpen && (
          <div className="lg:sticky lg:top-[76px] lg:max-h-[calc(100vh-92px)] lg:overflow-auto">
            <Customizer
              design={design}
              setDesign={setDesign}
              activeSection={activeSection}
              setActiveSection={setActiveSection}
            />
          </div>
        )}

        <div className="min-w-0 rounded-[28px] border border-slate-200 bg-white p-4">
          <CalendarPreview
            design={design}
            onDayClick={handleDayClick}
            onSelectSection={setActiveSection}
          />
        </div>
      </section>

      {eventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl">
            <h2 className="text-2xl font-black">Добавить событие</h2>
            <p className="mt-1 text-sm text-slate-500">{eventModal.date}</p>

            <div className="mt-5 space-y-3">
              <input
                value={eventModal.emoji}
                onChange={(e) => setEventModal({ ...eventModal, emoji: e.target.value })}
                placeholder="Emoji"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3"
              />

              <input
                value={eventModal.label}
                onChange={(e) => setEventModal({ ...eventModal, label: e.target.value })}
                placeholder="Название события"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                autoFocus
              />

              <textarea
                value={eventModal.note}
                onChange={(e) => setEventModal({ ...eventModal, note: e.target.value })}
                placeholder="Заметка"
                rows={3}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3"
              />

              <input
                type="color"
                value={eventModal.color}
                onChange={(e) => setEventModal({ ...eventModal, color: e.target.value })}
                className="h-12 w-full"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEventModal(null)}
                className="rounded-2xl border border-slate-200 px-5 py-3 font-black"
              >
                Отмена
              </button>

              <button
                type="button"
                onClick={saveEvent}
                className="rounded-2xl bg-orange-600 px-5 py-3 font-black text-white"
              >
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
