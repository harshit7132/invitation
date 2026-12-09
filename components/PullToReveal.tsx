"use client";

import { useRef, useState } from "react";
import { Countdown } from "@/components/Countdown";
import { triggerCelebrationBurst } from "@/components/PetalShower";

interface PullToRevealProps {
  googleCalendarUrl: string;
  onDownloadIcs: () => void;
}

const MAX_TRAVEL = 204;
const UNLOCK_THRESHOLD = 78;

export function PullToReveal({
  googleCalendarUrl,
  onDownloadIcs,
}: PullToRevealProps) {
  const [revealed, setRevealed] = useState(false);

  const parchmentRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const lowerRigRef = useRef<HTMLDivElement | null>(null);

  const dragging = useRef(false);
  const startY = useRef(0);
  const currentPull = useRef(0);
  const movedDuringPointer = useRef(false);

  const applyGpuFrame = (dy: number, animate: boolean) => {
    const clamped = Math.max(0, Math.min(MAX_TRAVEL, dy));
    currentPull.current = clamped;
    const progress = clamped / MAX_TRAVEL;
    const transitionValue = animate
      ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease"
      : "none";

    if (parchmentRef.current) {
      parchmentRef.current.style.transition = transitionValue;
      parchmentRef.current.style.clipPath = `inset(0px 0px ${Math.round(MAX_TRAVEL - clamped)}px 0px)`;
    }
    if (innerRef.current) {
      innerRef.current.style.transition = animate ? "opacity 380ms ease" : "none";
      innerRef.current.style.opacity =
        progress > 0.12 ? String(Math.min(1, progress * 1.4)) : "0";
    }
    if (lowerRigRef.current) {
      lowerRigRef.current.style.transition = transitionValue;
      lowerRigRef.current.style.transform = `translate3d(0, ${Math.round(clamped - MAX_TRAVEL)}px, 0)`;
    }
  };

  const finishReveal = () => {
    dragging.current = false;
    applyGpuFrame(MAX_TRAVEL, true);
    setRevealed(true);
    triggerCelebrationBurst();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed) return;
    dragging.current = true;
    movedDuringPointer.current = false;
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current || revealed) return;
    const dy = Math.max(0, Math.min(MAX_TRAVEL, e.clientY - startY.current));
    if (dy > 6) movedDuringPointer.current = true;
    applyGpuFrame(dy, false);
    if (dy >= UNLOCK_THRESHOLD) {
      finishReveal();
    }
  };

  const onPointerUp = () => {
    if (!dragging.current || revealed) return;
    dragging.current = false;
    if (!movedDuringPointer.current || currentPull.current >= UNLOCK_THRESHOLD) {
      finishReveal();
    } else {
      applyGpuFrame(0, true);
    }
  };

  return (
    <div className="stationery-card !px-4 !py-6 flex w-full flex-col items-center">
      <div className="stationery-sheen" />

      <div className="relative z-10 flex w-full flex-col items-center">
        <p className="text-xs font-medium text-[#f1d98a]/85">
          ॥ शुभ महोत्सव पंचांग ॥
        </p>
        <h2 className="mt-1 text-2xl text-[#f1d98a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          {revealed ? "पावन तिथि एवं समय" : "खींचकर तिथि खोलें"}
        </h2>

        {/* Royal Metallic Scroll Assembly */}
        <div className="relative mt-4 w-full max-w-[322px] sm:max-w-[356px]">
          {/* Top Carved Brass/Gold Scroll Rod */}
          <div className="scroll-rod relative z-20 flex h-4 items-center justify-between px-1">
            <span className="scroll-rod-cap -ml-2.5" />
            <span className="mx-3 h-[1px] flex-1 bg-white/30" />
            <span className="scroll-rod-cap -mr-2.5" />
          </div>

          {/* Fixed-height Parchment Stage: clipped cleanly on GPU with clip-path */}
          <div
            ref={parchmentRef}
            className="relative z-10 mx-2.5 h-[232px] overflow-hidden border-x-[2px] border-[#b78b36] bg-[radial-gradient(ellipse_at_50%_40%,#fff9eb_0%,#f6e5bf_65%,#e6cb91_100%)] text-[#3a1216] shadow-[inset_0_14px_20px_rgba(77,15,22,0.22),inset_0_-12px_18px_rgba(77,15,22,0.18)] will-change-[clip-path]"
            style={{ clipPath: `inset(0px 0px ${MAX_TRAVEL}px 0px)` }}
          >
            {/* Double royal stationery inner border + corner fleurons */}
            <div className="pointer-events-none absolute inset-2 border border-[#7a1c24]/35" />
            <div className="pointer-events-none absolute inset-3 border border-[#b78b36]/30" />

            <div
              ref={innerRef}
              className="flex h-full flex-col items-center justify-center px-3 py-3 text-center will-change-[opacity]"
              style={{ opacity: 0 }}
            >
              <span className="text-[11px] font-semibold text-[#7a1c24]">
                ❖ ॥ श्री राधा ॥ ❖
              </span>

              <span className="mt-1.5 rounded-full border border-[#7a1c24]/25 bg-[#7a1c24]/8 px-3 py-0.5 text-[10.5px] font-semibold text-[#7a1c24]">
                शनिवार से शुक्रवार
              </span>

              <div className="font-display mt-2 whitespace-nowrap text-[1.28rem] sm:text-[1.46rem] leading-snug text-[#4d0f16]">
                26 दिसम्बर से 1 जनवरी
              </div>

              <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7a1c24] to-[#541018] px-3.5 py-0.5 font-display text-sm text-[#f7e5ad] shadow-sm">
                <span>2026</span>
                <span className="text-[#c9a24a]">–</span>
                <span>2027</span>
              </div>

              <div className="my-2 flex items-center gap-2 text-[#9c7224]/70">
                <span className="h-px w-10 bg-[#9c7224]/40" />
                <span className="text-[10px]">❖</span>
                <span className="h-px w-10 bg-[#9c7224]/40" />
              </div>

              <p className="text-[11.5px] font-medium leading-relaxed text-[#3a1216]/90">
                प्रातः 9:30 से रात्रि भजन संध्या तक
                <br />
                गांधी मैदान, सरदारपुरा, जोधपुर (राज.)
              </p>
            </div>
          </div>

          {/* GPU-Translated Lower Rig: Bottom Rod + Tassel + Countdown */}
          <div
            ref={lowerRigRef}
            className="relative z-20 flex flex-col items-center will-change-transform"
            style={{ transform: `translate3d(0, -${MAX_TRAVEL}px, 0)` }}
          >
            <div className="scroll-rod flex h-4 w-full items-center justify-between px-1">
              <span className="scroll-rod-cap -ml-2.5" />
              <span className="mx-3 h-[1px] flex-1 bg-white/30" />
              <span className="scroll-rod-cap -mr-2.5" />
            </div>

            {/* Hanging Crimson & Gold Silk Tassel Handle */}
            <div className="flex flex-col items-center">
              <div className="h-4 w-[2px] bg-gradient-to-b from-[#f1d98a] to-[#c9a24a]" />
              <button
                type="button"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onClick={() => {
                  if (!revealed) finishReveal();
                }}
                aria-label={revealed ? "शुभ तिथि खुल गई है" : "नीचे खींचकर तिथि खोलें"}
                className={`group relative flex touch-none flex-col items-center focus:outline-none ${
                  revealed ? "cursor-default opacity-80" : "cursor-grab active:cursor-grabbing"
                }`}
              >
                <span className="h-3.5 w-3.5 rounded-full border border-[#f1d98a] bg-gradient-to-b from-[#c4303f] to-[#5b0d17] shadow-md" />
                <span className="mt-0.5 flex gap-[2px]">
                  <span className="h-6 w-[2.5px] rounded-b-full bg-gradient-to-b from-[#a81e2c] to-[#f1d98a]" />
                  <span className="h-7 w-[2.5px] rounded-b-full bg-gradient-to-b from-[#c4303f] to-[#f1d98a]" />
                  <span className="h-8 w-[3px] rounded-b-full bg-gradient-to-b from-[#8b1420] to-[#f1d98a]" />
                  <span className="h-7 w-[2.5px] rounded-b-full bg-gradient-to-b from-[#c4303f] to-[#f1d98a]" />
                  <span className="h-6 w-[2.5px] rounded-b-full bg-gradient-to-b from-[#a81e2c] to-[#f1d98a]" />
                </span>
              </button>

              {!revealed && (
                <p className="mt-2 animate-pulse text-xs text-[#f1d98a]/90">
                  फुंदने को नीचे खींचें या स्पर्श करें ↓
                </p>
              )}
            </div>

            {/* Live Countdown & Quick Calendar Reveal */}
            <div
              className={`mt-4 w-full transition-opacity duration-500 ${
                revealed ? "opacity-100" : "pointer-events-none opacity-55"
              }`}
            >
              <p className="text-xs text-[#f5ebd4]/90">
                {revealed
                  ? "॥ आप सभी सपरिवार सादर आमंत्रित हैं ॥"
                  : "तिथि खुलते ही पूर्ण पंचांग एवं कैलेंडर दिखेगा"}
              </p>

              <Countdown />

              <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#f1d98a]/70 bg-gradient-to-r from-[#f1d98a] via-[#e2c168] to-[#c9a24a] px-4 py-1.5 text-xs font-medium text-[#4d0f16] shadow-md transition active:scale-95"
                >
                  Google Calendar में जोड़ें
                </a>
                <button
                  type="button"
                  onClick={onDownloadIcs}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/70 bg-[#26050a]/90 px-3.5 py-1.5 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20 active:scale-95"
                >
                  कैलेंडर (.ics)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
