"use client";

import { useState } from "react";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthName = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric", timeZone: "UTC" });
const dayName = new Intl.DateTimeFormat(undefined, { dateStyle: "full", timeZone: "UTC" });

export function PitchCalendar({ initialDate, selectedDate, dates, onSelect }: {
  initialDate: string;
  selectedDate: string;
  dates: string[];
  onSelect: (date: string) => void;
}) {
  const [month, setMonth] = useState(() => {
    const date = initialDate ? new Date(initialDate + "T00:00:00Z") : new Date();
    return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
  });
  const current = new Date(month);
  const year = current.getUTCFullYear();
  const monthIndex = current.getUTCMonth();
  const firstColumn = (current.getUTCDay() + 6) % 7;
  const dayCount = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const counts = new Map<string, number>();
  dates.forEach(date => counts.set(date, (counts.get(date) || 0) + 1));

  return (
    <section className="card card-pad pitch-calendar" aria-label="Pitch calendar">
      <div className="pitch-calendar-header">
        <button className="btn small" type="button" aria-label="Previous month" onClick={() => setMonth(Date.UTC(year, monthIndex - 1, 1))}>‹</button>
        <strong aria-live="polite">{monthName.format(current)}</strong>
        <button className="btn small" type="button" aria-label="Next month" onClick={() => setMonth(Date.UTC(year, monthIndex + 1, 1))}>›</button>
      </div>
      <div className="pitch-calendar-grid">
        {weekdays.map(day => <span key={day} className="subtle">{day}</span>)}
        {Array.from({ length: firstColumn }, (_, index) => <span key={`space-${index}`} />)}
        {Array.from({ length: dayCount }, (_, index) => {
          const day = index + 1;
          const timestamp = Date.UTC(year, monthIndex, day);
          const date = new Date(timestamp).toISOString().slice(0, 10);
          const count = counts.get(date) || 0;
          return (
            <button key={date} type="button" className="btn pitch-calendar-day"
              aria-pressed={date === selectedDate}
              aria-label={`${dayName.format(timestamp)}, ${count} pitch slots`}
              onClick={() => onSelect(date)}>
              {day}
              {count > 0 && <small>{count}</small>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
