"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "मुख्य" },
  { id: "dates", label: "तिथि" },
  { id: "speakers", label: "वक्ता" },
  { id: "saints", label: "संत" },
  { id: "darshan", label: "दर्शन" },
  { id: "events", label: "उत्सव" },
  { id: "rsvp", label: "उपस्थिति" },
  { id: "venue", label: "स्थान" },
];

export function SectionNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const updateActiveByMidpoint = () => {
      const mid = window.innerHeight * 0.5;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          setActive(s.id);
          return;
        }
      }
    };

    updateActiveByMidpoint();
    window.addEventListener("scroll", updateActiveByMidpoint, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveByMidpoint);
  }, []);

  return (
    <nav
      aria-label="अनुभाग नेविगेशन"
      className="fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-1/2 z-40 flex -translate-x-1/2 flex-row items-center gap-2 rounded-full border border-[#c9a24a]/45 bg-[#2a070c]/80 px-3 py-1.5 shadow-lg backdrop-blur-md"
    >
      {SECTIONS.map((s) => {
        const isCurrent = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            title={s.label}
            aria-label={s.label}
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById(s.id)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`block h-2 rounded-full transition-all ${
              isCurrent
                ? "w-5 bg-[#f1d98a] shadow-[0_0_6px_#f1d98a]"
                : "w-2 bg-[#c9a24a]/45 hover:bg-[#f1d98a]/80"
            }`}
          />
        );
      })}
    </nav>
  );
}
