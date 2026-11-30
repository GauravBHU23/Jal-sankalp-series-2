"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { programme } from "./event";

type TimedEntry = readonly [time: string, title: string, byline?: string];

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
        <a className="button button-outline programme-pdf" href="/documents/programme.pdf" target="_blank" rel="noreferrer">Open programme PDF</a>
      </div>

      {programme.map((day, index) => (
        <div key={day.number} id={`programme-day-${index}`} className="agenda" role="tabpanel"
          aria-labelledby={`programme-tab-${index}`} hidden={activeDay !== index} tabIndex={0}>
          {day.items.map((item) => {
            if ("entry" in item) {
              const [time, title, byline] = item.entry;
              return <div className="agenda-row agenda-single" key={title}><span className="agenda-time">{time}</span><div><h3>{title}</h3>{byline && <p>{byline}</p>}</div></div>;
            }
            return (
              <section className="agenda-group" key={item.label}>
                <header><span>{item.label}</span><h3>{item.title}</h3></header>
                {groupEntriesByTime(item.entries).map((slot, slotIndex) => slot.entries.length > 1 ? (
                  <div className="agenda-row agenda-shared-row" key={`${slot.time}-${slotIndex}`}>
                    <span className="agenda-time">{slot.time}</span>
                    <div className="agenda-detail-stack">
                      {slot.entries.map(([, title, byline], entryIndex) => (
                        <div className="agenda-detail-line" key={`${title}-${entryIndex}`}>
                          <span>{title}</span><strong>{byline || ""}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="agenda-row" key={`${slot.time}-${slotIndex}`}>
                    <span className="agenda-time">{slot.time}</span>
                    <div>{slot.entries[0][2] && <p className="agenda-byline">{slot.entries[0][2]}</p>}<p>{slot.entries[0][1]}</p></div>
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
