"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { programme } from "./event";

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
        <a className="text-link" href="/documents/programme.pdf" target="_blank" rel="noreferrer">Open programme PDF</a>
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
                {item.entries.map(([time, title, byline]) => (
                  <div className="agenda-row" key={time}>
                    <span className="agenda-time">{time}</span>
                    <div>{byline && <p className="agenda-byline">{byline}</p>}<p>{title}</p></div>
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
