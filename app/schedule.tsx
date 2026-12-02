"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { programme, speakers } from "./event";

type TimedEntry = readonly [time: string, title: string, byline?: string, sessionMode?: "Online" | "Offline"];

function getSessionMode(byline: string | undefined, sessionMode: "Online" | "Offline" | undefined) {
  if (sessionMode) return sessionMode;
  if (!byline) return undefined;
  return speakers.find(([, name]) => byline.startsWith(name)) ? "Offline" as const : undefined;
}

function SessionByline({ byline, sessionMode }: { byline?: string; sessionMode?: "Online" | "Offline" }) {
  if (!byline) return null;
  const resolvedMode = getSessionMode(byline, sessionMode);
  return <>{byline}{resolvedMode && <span className={`session-mode session-mode-${resolvedMode.toLowerCase()}`}>{resolvedMode}</span>}</>;
}

const countryZones: Record<string, { timeZone: string; label: string }> = {
  Germany: { timeZone: "Europe/Berlin", label: "Germany (CET)" },
  USA: { timeZone: "America/New_York", label: "US Eastern (EST)" },
  Israel: { timeZone: "Asia/Jerusalem", label: "Israel (UTC+2)" },
  Denmark: { timeZone: "Europe/Copenhagen", label: "Denmark (CET)" },
  "Saudi Arabia": { timeZone: "Asia/Riyadh", label: "Saudi Arabia (UTC+3)" },
};

function to24Hour(hour: number, meridiem: string) {
  const normalized = hour % 12;
  return meridiem.toUpperCase() === "PM" ? normalized + 12 : normalized;
}

function getCountryLocalTime(time: string, byline: string | undefined, dayIndex: number) {
  if (!byline) return null;
  const speaker = speakers.find(([, name]) => byline.startsWith(name));
  const zone = speaker ? countryZones[speaker[3]] : undefined;
  const match = time.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*[–-]\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  if (!zone || !match) return null;

  const startHour = to24Hour(Number(match[1]), match[3] || match[6] || "AM");
  const startMinute = Number(match[2] || 0);
  const endHour = to24Hour(Number(match[4]), match[6]);
  const endMinute = Number(match[5] || 0);
  const dayOfMonth = dayIndex === 0 ? 3 : 4;
  const indiaToUtc = (hour: number, minute: number) => Date.UTC(2026, 11, dayOfMonth, hour, minute) - 330 * 60_000;
  const format = new Intl.DateTimeFormat("en-US", { timeZone: zone.timeZone, hour: "numeric", minute: "2-digit" });

  return {
    label: zone.label,
    range: `${format.format(new Date(indiaToUtc(startHour, startMinute)))}–${format.format(new Date(indiaToUtc(endHour, endMinute)))}`,
  };
}

function AgendaTime({ time, byline, dayIndex }: { time: string; byline?: string; dayIndex: number }) {
  const localTime = getCountryLocalTime(time, byline, dayIndex);
  return (
    <span className="agenda-time">
      <span>{localTime ? `IST: ${time}` : time}</span>
      {localTime && <small className="agenda-local-time">{localTime.label}: {localTime.range}</small>}
    </span>
  );
}

function groupEntriesByTime(entries: readonly TimedEntry[]) {
  const slots: { time: string; entries: TimedEntry[] }[] = [];
  for (const entry of entries) {
    const last = slots[slots.length - 1];
    if (last?.time === entry[0]) last.entries.push(entry);
    else slots.push({ time: entry[0], entries: [entry] });
  }
  return slots;
}

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const destinations: Record<string, number> = {
      ArrowLeft: (activeDay + programme.length - 1) % programme.length,
      ArrowRight: (activeDay + 1) % programme.length,
      Home: 0,
      End: programme.length - 1,
    };
    const nextDay = destinations[event.key];
    if (nextDay === undefined) return;
    event.preventDefault();
    setActiveDay(nextDay);
    tabs.current[nextDay]?.focus();
  }

  return (
    <div className="programme-layout">
      <div className="programme-controls">
        <div className="day-tabs" role="tablist" aria-label="Programme by day">
          {programme.map((day, index) => (
            <button key={day.number} type="button" ref={(element) => { tabs.current[index] = element; }}
              id={`programme-tab-${index}`} role="tab" aria-selected={activeDay === index}
              aria-controls={`programme-day-${index}`} tabIndex={activeDay === index ? 0 : -1}
              onClick={() => setActiveDay(index)} onKeyDown={handleKeys}>
              <span>{day.number}</span>
              <strong>{day.date}</strong>
              <small>{day.format}</small>
            </button>
          ))}
        </div>
        <a className="button button-outline programme-pdf" href="/documents/programme.pdf" target="_blank" rel="noreferrer" aria-label="Open programme PDF">
          <span>Open programme</span>
          <span className="download-action-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 17v3h14v-3" />
            </svg>
          </span>
        </a>
      </div>

      {programme.map((day, index) => (
        <div key={day.number} id={`programme-day-${index}`} className="agenda" role="tabpanel"
          aria-labelledby={`programme-tab-${index}`} hidden={activeDay !== index} tabIndex={0}>
          {day.items.map((item) => {
            if ("entry" in item) {
              const [time, title, byline] = item.entry;
              const sessionMode = item.entry[3];
              return <div className="agenda-row agenda-single" key={title}><AgendaTime time={time} byline={byline} dayIndex={index} /><div><h3>{title}</h3>{byline && <p><SessionByline byline={byline} sessionMode={sessionMode} /></p>}</div></div>;
            }
            return (
              <section className="agenda-group" key={item.label}>
                <header><span>{item.label}</span><h3>{item.title}</h3></header>
                {groupEntriesByTime(item.entries).map((slot, slotIndex) => slot.entries.length > 1 ? (
                  <div className="agenda-row agenda-shared-row" key={`${slot.time}-${slotIndex}`}>
                    <AgendaTime time={slot.time} byline={slot.entries[0][2]} dayIndex={index} />
                    <div className="agenda-detail-stack">
                      {slot.entries.map(([, title, byline, sessionMode], entryIndex) => (
                        <div className="agenda-detail-line" key={`${title}-${entryIndex}`}>
                          <span>{title}</span><strong><SessionByline byline={byline} sessionMode={sessionMode} /></strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="agenda-row" key={`${slot.time}-${slotIndex}`}>
                    <AgendaTime time={slot.time} byline={slot.entries[0][2]} dayIndex={index} />
                    <div>{slot.entries[0][2] && <p className="agenda-byline"><SessionByline byline={slot.entries[0][2]} sessionMode={slot.entries[0][3]} /></p>}<p>{slot.entries[0][1]}</p></div>
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      ))}
    </div>
  );
}
