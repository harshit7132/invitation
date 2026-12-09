"use client";

import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-12-26T09:30:00+05:30").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = timeLeft
    ? [
        { value: String(timeLeft.days).padStart(2, "0"), label: "दिन" },
        { value: String(timeLeft.hours).padStart(2, "0"), label: "घंटे" },
        { value: String(timeLeft.minutes).padStart(2, "0"), label: "मिनट" },
        { value: String(timeLeft.seconds).padStart(2, "0"), label: "सेकंड" },
      ]
    : [
        { value: "--", label: "दिन" },
        { value: "--", label: "घंटे" },
        { value: "--", label: "मिनट" },
        { value: "--", label: "सेकंड" },
      ];

  return (
    <div
      className="mt-3 grid grid-cols-4 gap-2 text-center"
      aria-label="महोत्सव काउंटडाउन"
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-[#c9a24a]/65 bg-gradient-to-b from-[#3d0a11]/95 to-[#220408]/98 px-1.5 py-2 shadow-[inset_0_0_0_1px_rgba(241,217,138,0.14),0_4px_10px_rgba(0,0,0,0.4)]"
        >
          <div className="font-display text-lg leading-none tabular-nums text-[#f1d98a]">
            {item.value}
          </div>
          <div className="mt-1 text-[10.5px] text-[#f3e9d2]/85">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
