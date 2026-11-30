"use client";

import { useEffect, useState } from "react";
import { event } from "./event";

const startTime = Date.parse(event.start);
const endTime = Date.parse(event.end);
const units = [
  { label: "Days", divisor: 86400 },
  { label: "Hours", divisor: 3600, cycle: 24 },
  { label: "Minutes", divisor: 60, cycle: 60 },
  { label: "Seconds", divisor: 1, cycle: 60 },
];

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const seconds = now === null ? null : Math.max(0, Math.ceil((startTime - now) / 1000));
  const hasStarted = now !== null && now >= startTime;
  const hasEnded = now !== null && now >= endTime;

  return (
    <aside className="countdown" aria-labelledby="countdown-heading">
      <div className="countdown-copy">
        <p className="eyebrow"><span className="signal" aria-hidden="true" /> Symposium countdown</p>
        <h2 id="countdown-heading">{hasStarted ? "Symposium inauguration" : "Inauguration begins in"}</h2>
        <p>Thursday, 03 December · 9:00 AM IST</p>
      </div>
      {hasStarted ? (
        <p className="countdown-status" role="status">{hasEnded ? "The symposium has concluded" : "The symposium has begun"}</p>
      ) : (
        <div className="countdown-clock" role="timer" aria-label="Time until the inauguration" aria-live="off">
          {units.map(({ label, divisor, cycle }) => {
            const amount = seconds === null ? null : Math.floor(seconds / divisor);
            const value = amount === null ? "–" : String(cycle ? amount % cycle : amount).padStart(2, "0");
            return <div className="countdown-unit" key={label}><span className="clock-value" key={value}>{value}</span><small>{label}</small></div>;
          })}
        </div>
      )}
    </aside>
  );
}
