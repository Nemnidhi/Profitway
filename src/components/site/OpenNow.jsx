"use client";
import { useEffect, useState } from "react";

/** "Open now" / "Closed now" by Indian time, worked out in the visitor's browser. */
export default function OpenNow({ hours, openLabel, closedLabel }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const check = () => {
      const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((p) => [p.type, p.value]));
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
      const now = `${parts.hour}:${parts.minute}`;
      setOpen(hours.some((h) => h.days.includes(day) && now >= h.open && now < h.close));
    };
    const first = setTimeout(check, 0);
    const timer = setInterval(check, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [hours]);
  if (open === null) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${open ? "bg-brand-50 text-brand-700" : "bg-slate-100 text-slate-600"}`}>
      <span className={`h-2 w-2 rounded-full ${open ? "bg-brand-600" : "bg-slate-400"}`} aria-hidden="true" />
      {open ? openLabel : closedLabel}
    </span>
  );
}
