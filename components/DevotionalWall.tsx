"use client";

import { useState } from "react";

const BHAV_OPTIONS = [
  "🌹 श्री राधे नाम स्मरण",
  "🪷 युगल सरकार दर्शन भाव",
  "🎶 रसिक संकीर्तन आनन्द",
  "🙏 संत सान्निध्य कृपा",
];

interface SavedBhav {
  name: string;
  bhav: string;
  message: string;
}

export function DevotionalWall() {
  const [selectedBhav, setSelectedBhav] = useState(BHAV_OPTIONS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [offered, setOffered] = useState<SavedBhav | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem("mahotsav-bhav-patra");
      return raw ? (JSON.parse(raw) as SavedBhav) : null;
    } catch {
      return null;
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const entry: SavedBhav = {
      name: name.trim() || "एक भावुक भक्त",
      bhav: selectedBhav,
      message:
        message.trim() ||
        "श्री राधा गोपाल प्रभु के चरणों में कोटि-कोटि वंदन एवं सादर प्रणाम।",
    };

    try {
      await fetch("/api/bhav", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
    } catch {
      // keep local confirmation even if network is offline
    }

    setOffered(entry);
    setSubmitting(false);
    try {
      window.localStorage.setItem("mahotsav-bhav-patra", JSON.stringify(entry));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="stationery-card relative overflow-hidden">
      <div className="stationery-sheen" />

      <div className="text-center">
        <p className="text-xs font-medium text-[#f1d98a]/85">
          ॥ हृदय की भक्तिमयी अर्जी ॥
        </p>
        <h2 className="mt-1 text-2xl text-[#f1d98a]">
          श्री राधा गोपाल भाव अर्पण
        </h2>
        <p className="mt-1 text-xs text-[#f5ebd4]/85">
          ठाकुर जी के चरणों में अपना भक्ति भाव व मंगल संदेश अर्पित करें
        </p>
      </div>

      {offered ? (
        <div className="mt-5 rounded-xl border border-[#f1d98a]/65 bg-gradient-to-b from-[#3d0a11]/90 to-[#240509]/95 p-5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#f1d98a]/70 bg-[#541118] text-xl shadow-[0_0_20px_rgba(241,217,138,0.35)]">
            🪔
          </div>
          <p className="mt-2.5 text-[11px] font-medium text-[#f1d98a]/85">
            {offered.bhav}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#f9e8b2]">
            “{offered.message}”
          </p>
          <p className="mt-2.5 text-xs font-medium text-[#f5ebd4]/85">
            — {offered.name}
          </p>
          <button
            type="button"
            onClick={() => setOffered(null)}
            className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/55 px-4 py-1.5 text-[11px] text-[#f1d98a] transition hover:bg-[#c9a24a]/15"
          >
            नया भाव अर्पित करें
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-left">
          <div>
            <p className="mb-1.5 text-xs font-medium text-[#f1d98a]">
              अपना भाव पुष्प चुनें
            </p>
            <div className="grid grid-cols-2 gap-2">
              {BHAV_OPTIONS.map((option) => {
                const active = selectedBhav === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedBhav(option)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2 text-center text-[11px] font-medium transition ${
                      active
                        ? "border-[#f1d98a] bg-[#f1d98a]/20 text-[#f9e8b2] shadow-[0_0_12px_rgba(241,217,138,0.2)]"
                        : "border-[#c9a24a]/35 bg-[#2a070c]/60 text-[#f5ebd4]/80 hover:border-[#f1d98a]/60"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="bhav-message"
              className="mb-1 block text-xs font-medium text-[#f1d98a]"
            >
              आपका भक्ति भाव / हृदय के उद्गार
            </label>
            <textarea
              id="bhav-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="जैसे: राधे राधे! श्री वृन्दावन धाम की कृपा सदैव बनी रहे..."
              className="w-full rounded-lg border border-[#c9a24a]/45 bg-[#2a070c]/75 px-3 py-2 text-xs text-[#f5ebd4] placeholder:text-[#f5ebd4]/45 focus:border-[#f1d98a] focus:outline-none"
            />
          </div>

          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="आपका शुभ नाम (वैकल्पिक)"
              className="w-full rounded-lg border border-[#c9a24a]/45 bg-[#2a070c]/75 px-3 py-2 text-xs text-[#f5ebd4] placeholder:text-[#f5ebd4]/45 focus:border-[#f1d98a] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-full bg-gradient-to-r from-[#f1d98a] via-[#e2c168] to-[#c9a24a] px-5 py-2.5 text-sm font-medium text-[#4d0f16] shadow-lg transition active:scale-95 disabled:opacity-70"
          >
            {submitting ? "🪔 भाव अर्पित हो रहा है..." : "🪔 भाव अर्पित करें"}
          </button>
        </form>
      )}
    </div>
  );
}
