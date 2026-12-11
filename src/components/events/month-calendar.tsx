"use client";

import { useState } from "react";

type CalendarEvent = {
  id: string;
  title: string;
  date: string;
};

type MonthCalendarProps = {
  events: CalendarEvent[];
  selectedDate: string | null;
  onSelectDate: (date: string | null) => void;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function monthKey(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

export function MonthCalendar({ events, selectedDate, onSelectDate }: MonthCalendarProps) {
  const [cursor, setCursor] = useState({ year: 2026, month: 11 });

  const { year, month } = cursor;
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const label = new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const datesWithEvents = new Set(
    events
      .filter((event) => event.date.startsWith(monthKey(year, month)))
      .map((event) => event.date),
  );

  const cells: Array<number | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#111111] p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/60">
            Calendar
          </p>
          <h2 className="font-serif text-2xl font-semibold text-neutral-100">{label}</h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setCursor((current) => {
                const next = new Date(current.year, current.month - 1, 1);
                return { year: next.getFullYear(), month: next.getMonth() };
              })
            }
            className="rounded-full border border-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400 transition-colors duration-200 hover:border-gold/30 hover:text-gold active:scale-[0.97]"
            aria-label="Previous month"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() =>
              setCursor((current) => {
                const next = new Date(current.year, current.month + 1, 1);
                return { year: next.getFullYear(), month: next.getMonth() };
              })
            }
            className="rounded-full border border-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400 transition-colors duration-200 hover:border-gold/30 hover:text-gold active:scale-[0.97]"
            aria-label="Next month"
          >
            Next
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, index) => {
          if (!day) return <div key={`empty-${index}`} className="aspect-square" />;
          const date = `${monthKey(year, month)}-${String(day).padStart(2, "0")}`;
          const hasEvent = datesWithEvents.has(date);
          const isSelected = selectedDate === date;
          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDate(isSelected ? null : date)}
              disabled={!hasEvent && !isSelected}
              className={`aspect-square rounded-xl text-sm transition-colors duration-200 ease-out active:scale-[0.97] disabled:active:scale-100 ${
                isSelected
                  ? "bg-gold text-neutral-950"
                  : hasEvent
                    ? "bg-gold/15 text-gold hover:bg-gold/25"
                    : "cursor-default text-neutral-700"
              }`}
              aria-pressed={isSelected}
              aria-label={hasEvent ? `${label} ${day}, events scheduled` : `${label} ${day}`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <button
          type="button"
          onClick={() => onSelectDate(null)}
          className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold/70 transition-colors duration-200 hover:text-gold"
        >
          Show all events
        </button>
      )}
    </div>
  );
}
