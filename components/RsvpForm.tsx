"use client";

import { useEffect, useState } from "react";

interface RsvpEntry {
  name: string;
  status: "accept" | "decline";
  guests: string;
  note: string;
}

const STORAGE_KEY = "rgrm-rsvp-2026";

export function RsvpForm() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"accept" | "decline">("accept");
  const [guests, setGuests] = useState("2");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState<RsvpEntry | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setSubmitted(JSON.parse(saved) as RsvpEntry);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const entry: RsvpEntry = {
      name: name.trim(),
      status,
      guests,
      note: note.trim(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(entry);
  };

  if (submitted) {
    return (
      <div className="stationery-card text-center">
        <div className="stationery-sheen" />
        <p className="text-xs font-medium text-[#f1d98a]/85">
          ॥ प्रतिउत्तर पत्र ॥
        </p>
        <h3 className="mt-2 font-display text-2xl text-[#f1d98a]">
          सादर धन्यवाद, {submitted.name} जी
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#f5ebd4]/90">
          {submitted.status === "accept"
            ? `आपकी सहर्ष उपस्थिति की सूचना (${submitted.guests} सदस्य) सादर प्राप्त हुई।`
            : "आपकी शुभकामना सूचना सादर प्राप्त हुई।"}
        </p>
        {submitted.note && (
          <div className="mt-3 rounded border border-[#c9a24a]/40 bg-[#240509]/80 px-3.5 py-2.5 text-xs italic text-[#f1d98a]">
            “{submitted.note}”
          </div>
        )}
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/80 bg-[#36080e]/90 px-5 py-1.5 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20 active:scale-95"
        >
          विवरण संशोधित करें
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="stationery-card text-left">
      <div className="stationery-sheen" />

      {/* Header */}
      <div className="text-center">
        <p className="text-xs font-medium text-[#f1d98a]/85">
          ॥ प्रतिउत्तर पत्र · RSVP ॥
        </p>
        <h2 className="mt-1 font-display text-2xl text-[#f1d98a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          उपस्थिति सूचना
        </h2>
        <p className="mt-1 text-xs text-[#f5ebd4]/85">
          कृपया 20 दिसम्बर से पूर्व अपनी स्वीकृति प्रेषित करें
        </p>
      </div>

      <div className="mt-5 space-y-4 text-sm">
        {/* Name input */}
        <div>
          <label htmlFor="rsvp-name" className="mb-1 block text-xs font-medium text-[#f1d98a]">
            श्री / श्रीमती (शुभ नाम) *
          </label>
          <input
            id="rsvp-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="जैसे: श्री रमेश कुमार शर्मा"
            className="w-full rounded border border-[#c9a24a]/60 bg-[#26050a]/90 px-3.5 py-2 text-sm text-[#f5ebd4] placeholder:text-[#f5ebd4]/40 focus:border-[#f1d98a] focus:outline-none focus:ring-1 focus:ring-[#f1d98a]/50"
          />
        </div>

        {/* Attendance Status - Checkbox/Radio options */}
        <div>
          <span className="mb-1.5 block text-xs font-medium text-[#f1d98a]">
            आपकी उपस्थिति स्थिति *
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setStatus("accept")}
              className={`flex cursor-pointer items-center gap-2.5 rounded border px-3 py-2 text-xs transition ${
                status === "accept"
                  ? "border-[#f1d98a] bg-[#5c121a]/90 text-[#f1d98a] shadow-md"
                  : "border-[#c9a24a]/40 bg-[#26050a]/60 text-[#f5ebd4]/75 hover:border-[#c9a24a]/70"
              }`}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${
                  status === "accept"
                    ? "border-[#f1d98a] bg-[#f1d98a] text-[#4d0f16]"
                    : "border-[#c9a24a]/50"
                }`}
              >
                {status === "accept" && "✓"}
              </span>
              <span>सहर्ष स्वीकार (सपरिवार)</span>
            </button>

            <button
              type="button"
              onClick={() => setStatus("decline")}
              className={`flex cursor-pointer items-center gap-2.5 rounded border px-3 py-2 text-xs transition ${
                status === "decline"
                  ? "border-[#f1d98a] bg-[#5c121a]/90 text-[#f1d98a] shadow-md"
                  : "border-[#c9a24a]/40 bg-[#26050a]/60 text-[#f5ebd4]/75 hover:border-[#c9a24a]/70"
              }`}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${
                  status === "decline"
                    ? "border-[#f1d98a] bg-[#f1d98a] text-[#4d0f16]"
                    : "border-[#c9a24a]/50"
                }`}
              >
                {status === "decline" && "✓"}
              </span>
              <span>क्षमा सहित अनुपस्थिति</span>
            </button>
          </div>
        </div>

        {/* Number of Guests */}
        {status === "accept" && (
          <div>
            <label htmlFor="rsvp-guests" className="mb-1 block text-xs font-medium text-[#f1d98a]">
              कुल पधारने वाले सदस्य
            </label>
            <select
              id="rsvp-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded border border-[#c9a24a]/60 bg-[#26050a]/90 px-3.5 py-2 text-sm text-[#f5ebd4] focus:border-[#f1d98a] focus:outline-none"
            >
              <option value="1">1 सदस्य</option>
              <option value="2">2 सदस्य</option>
              <option value="3">3 सदस्य</option>
              <option value="4">4 सदस्य</option>
              <option value="5+">5 या अधिक सदस्य (सपरिवार)</option>
            </select>
          </div>
        )}

        {/* Wishes / Note */}
        <div>
          <label htmlFor="rsvp-note" className="mb-1 block text-xs font-medium text-[#f1d98a]">
            शुभकामना / संदेश (वैकल्पिक)
          </label>
          <textarea
            id="rsvp-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="राधे राधे..."
            className="w-full rounded border border-[#c9a24a]/60 bg-[#26050a]/90 px-3.5 py-2 text-sm text-[#f5ebd4] placeholder:text-[#f5ebd4]/40 focus:border-[#f1d98a] focus:outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#f1d98a] via-[#e2c168] to-[#c9a24a] py-2.5 text-center font-display text-sm font-medium text-[#4d0f16] shadow-lg transition hover:brightness-105 active:scale-[0.98]"
        >
          स्वीकृति प्रेषित करें
        </button>
      </div>
    </form>
  );
}
