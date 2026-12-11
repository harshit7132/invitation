"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DarshanItem } from "@/data/guests";

export function DarshanCard({
  item,
  compact = false,
}: {
  item: DarshanItem;
  compact?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cardKey = `${compact ? "grid" : "carousel"}-${item.date}`;

  useEffect(() => {
    const onOtherDarshan = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail !== cardKey && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setPlaying(false);
      }
    };
    window.addEventListener("darshan-audio-start", onOtherDarshan);
    return () => {
      window.removeEventListener("darshan-audio-start", onOtherDarshan);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [cardKey]);

  // Stop Dham audio and resume background bhajan when user scrolls away from #darshan
  useEffect(() => {
    if (!playing) return;
    const section = document.getElementById("darshan");
    if (!section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const outOfView =
        rect.bottom < 80 || rect.top > window.innerHeight - 80;
      if (outOfView && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setPlaying(false);
        setFlipped(false);
        window.dispatchEvent(new CustomEvent("darshan-audio-stop"));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [playing]);

  const handleTap = () => {
    const nextFlipped = !flipped;
    setFlipped(nextFlipped);

    const el = audioRef.current;
    if (!el || !item.audio) return;

    if (nextFlipped) {
      window.dispatchEvent(new CustomEvent("darshan-card-tapped"));
      window.dispatchEvent(
        new CustomEvent("darshan-audio-start", { detail: cardKey })
      );
      el.currentTime = 0;
      el.volume = 0.9;
      const p = el.play();
      if (p && typeof p.then === "function") {
        p.then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        setPlaying(true);
      }
    } else {
      el.pause();
      el.currentTime = 0;
      setPlaying(false);
      window.dispatchEvent(new CustomEvent("darshan-audio-stop"));
    }
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-pressed={flipped}
      className={`flip w-full cursor-pointer text-center focus:outline-none ${
        compact ? "flip-compact" : ""
      } ${flipped ? "on" : ""}`}
    >
      {item.audio && (
        <audio
          ref={audioRef}
          src={item.audio}
          preload="auto"
          onEnded={() => {
            setPlaying(false);
            window.dispatchEvent(new CustomEvent("darshan-audio-stop"));
          }}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
      )}

      <div className="flip-in">
        {/* Front Face: Temple Arch Showcase */}
        <div className="face f !p-0 overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority
            sizes={compact ? "180px" : "265px"}
            className="object-cover object-center transition-transform duration-700"
          />

          {/* Warm vignette + bottom gradient scrim for razor-sharp text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f0408] via-[#2b060c]/45 to-black/20"
          />

          {/* Inner delicate gold hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[70px_70px_8px_8px] border border-[#f1d98a]/40"
          />

          {/* Top Floating Date Ribbon */}
          <span className="relative z-10 mt-3 rounded-full border border-[#f1d98a]/65 bg-[#2a070c]/85 px-3 py-0.5 text-[10.5px] font-medium text-[#f1d98a] shadow-md">
            {item.date}
          </span>

          {/* Bottom Temple Title & Flip Cue */}
          <div className="relative z-10 mt-auto w-full px-3 pb-3 pt-6">
            <b className="block font-display text-[1.15rem] leading-tight text-[#f9e8b2] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              {item.title}
            </b>
            <span className="mt-1 block text-[10.5px] text-[#f5ebd4]/85">
              छूकर भाव पढ़ें ↻
            </span>
          </div>
        </div>

        {/* Back Face: Sacred Bhakti Quote */}
        <div className="face b !p-4 overflow-hidden">
          <Image
            src={item.image}
            alt=""
            fill
            sizes={compact ? "180px" : "265px"}
            className="object-cover object-center opacity-18"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[70px_70px_8px_8px] border border-[#f1d98a]/45"
          />
          <span className="relative z-10 text-[10.5px] text-[#f1d98a]/85">
            ❖ {item.date} ❖
          </span>
          <p
            className={`relative z-10 my-1.5 overflow-y-auto text-[#f9e8b2] not-italic ${
              compact
                ? "max-h-[140px] text-[10px] leading-snug"
                : "max-h-[225px] text-[11.5px] sm:text-[12px] leading-relaxed"
            }`}
          >
            {item.quote}
          </p>
          <span className="relative z-10 text-[10px] text-[#f5ebd4]/75">
            {playing ? "♪ पावन भजन चल रहा है · " : ""}वापस पलटें ↺
          </span>
        </div>
      </div>
    </button>
  );
}
