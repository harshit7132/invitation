"use client";

import { useEffect, useRef, useState } from "react";

interface CoverflowCarouselProps<T> {
  items: T[];
  initialIndex?: number;
  heightClass?: string;
  hintText?: string;
  renderCard: (item: T, index: number, isActive: boolean) => React.ReactNode;
  coachStep?: 0 | 1 | 2;
  onCoachNext?: () => void;
}

function getCardStyle(offsetFloat: number) {
  const abs = Math.abs(offsetFloat);
  const clamped = Math.max(-2.2, Math.min(2.2, offsetFloat));
  const translatePct = clamped * 56;
  const scale = Math.max(0.7, 1 - Math.min(abs, 2) * 0.15);
  const rotateY = Math.max(-18, Math.min(18, -clamped * 14));
  const opacity = abs >= 1.85 ? 0 : Math.max(0, 1 - abs * 0.28);
  const zIndex = Math.round(30 - abs * 10);
  return {
    transform: `translate3d(${translatePct.toFixed(1)}%, 0, 0) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`,
    opacity: opacity.toFixed(3),
    zIndex: String(zIndex),
  };
}

export function CoverflowCarousel<T>({
  items,
  initialIndex = 0,
  heightClass = "h-[300px]",
  hintText = "स्वाइप करके देखें",
  renderCard,
  coachStep = 0,
  onCoachNext,
}: CoverflowCarouselProps<T>) {
  const [activeIndex, setActiveIndex] = useState(
    Math.min(initialIndex, Math.max(0, items.length - 1))
  );
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const startX = useRef<number | null>(null);
  const deltaX = useRef(0);
  const dragged = useRef(false);

  const applyPositions = (fracOffset: number, animate: boolean) => {
    const trans = animate
      ? "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease"
      : "none";
    items.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      const st = getCardStyle(idx - activeIndex + fracOffset);
      el.style.transition = trans;
      el.style.transform = st.transform;
      el.style.opacity = st.opacity;
      el.style.zIndex = st.zIndex;
    });
  };

  useEffect(() => {
    applyPositions(0, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, items.length]);

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(items.length - 1, i + 1));

  const beginDrag = (x: number) => {
    startX.current = x;
    deltaX.current = 0;
    dragged.current = false;
  };

  const moveDrag = (x: number) => {
    if (startX.current === null) return;
    const dx = x - startX.current;
    deltaX.current = dx;
    if (Math.abs(dx) > 6) dragged.current = true;
    const frac = Math.max(-1.05, Math.min(1.05, dx / 220));
    applyPositions(frac, false);
  };

  const endDrag = () => {
    if (startX.current === null) return;
    const dx = deltaX.current;
    startX.current = null;
    deltaX.current = 0;

    if (dx < -35 && activeIndex < items.length - 1) {
      setActiveIndex((i) => i + 1);
    } else if (dx > 35 && activeIndex > 0) {
      setActiveIndex((i) => i - 1);
    } else {
      applyPositions(0, true);
    }
  };

  return (
    <div className="w-full select-none">
      {/* 3D Coverflow Stage */}
      <div
        className={`relative mx-auto flex w-full touch-pan-y items-center justify-center overflow-visible ${heightClass}`}
        style={{ perspective: "1100px" }}
        onTouchStart={(e) => beginDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
        onTouchCancel={endDrag}
        onPointerDown={(e) => {
          if (e.pointerType !== "touch") beginDrag(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "touch") moveDrag(e.clientX);
        }}
        onPointerUp={(e) => {
          if (e.pointerType !== "touch") endDrag();
        }}
        onPointerCancel={(e) => {
          if (e.pointerType !== "touch") endDrag();
        }}
      >
        {items.map((item, idx) => {
          const offset = idx - activeIndex;
          const isActive = offset === 0;
          const abs = Math.abs(offset);
          const initialStyle = getCardStyle(offset);

          return (
            <div
              key={idx}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!dragged.current && !isActive) setActiveIndex(idx);
              }}
              className="absolute w-[74%] max-w-[265px] will-change-[transform,opacity]"
              style={{
                transform: initialStyle.transform,
                opacity: Number(initialStyle.opacity),
                zIndex: Number(initialStyle.zIndex),
                pointerEvents: abs >= 2 ? "none" : "auto",
                cursor: isActive ? "default" : "pointer",
              }}
            >
              {renderCard(item, idx, isActive)}
            </div>
          );
        })}
      </div>

      {/* Pagination Dots & Swipe Controls */}
      <div className="mt-3 flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={activeIndex === 0}
            aria-label="पिछला कार्ड"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/50 bg-[#2a070c]/80 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ‹
          </button>

          <div className="flex items-center gap-1.5">
            {items.map((_, idx) => {
              const current = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`कार्ड ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    current
                      ? "w-6 bg-[#f1d98a] shadow-[0_0_8px_rgba(241,217,138,0.7)]"
                      : "w-1.5 bg-[#c9a24a]/45 hover:bg-[#f1d98a]/75"
                  }`}
                />
              );
            })}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                next();
                if (coachStep === 2) onCoachNext?.();
              }}
              disabled={activeIndex === items.length - 1}
              aria-label="अगला कार्ड"
              className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-xs transition disabled:cursor-not-allowed disabled:opacity-30 ${
                coachStep === 2
                  ? "relative z-40 scale-125 border-[#f9e8b2] bg-[#4d0f16] text-[#f9e8b2] ring-2 ring-[#f1d98a] shadow-[0_0_22px_rgba(241,217,138,0.95)]"
                  : "border-[#c9a24a]/50 bg-[#2a070c]/80 text-[#f1d98a] hover:bg-[#c9a24a]/20"
              }`}
            >
              ›
            </button>

            {coachStep === 2 && (
              <div className="pointer-events-none absolute top-[calc(100%+6px)] right-[-12px] z-50 flex flex-col items-end">
                <span className="mr-3 text-2xl animate-bounce drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]" aria-hidden="true">
                  👆
                </span>
                <div className="mt-0.5 whitespace-nowrap rounded-xl border border-[#f9e8b2] bg-[#2a070c]/95 px-3 py-1.5 text-[11px] font-medium text-[#f9e8b2] shadow-[0_8px_24px_rgba(0,0,0,0.85),0_0_16px_rgba(241,217,138,0.45)]">
                  अगले तीर्थ के लिए तीर (›) पर स्पर्श करें
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-[11px] text-[#f1d98a]/80">
          ‹› {hintText}
        </p>
      </div>

      {/* Step 1 One-Time Coachmark Highlight Over Active Card */}
      {coachStep === 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[270px] items-center justify-center">
          <div className="relative flex h-[270px] w-[265px] flex-col items-center justify-center rounded-[80px_80px_12px_12px] border-2 border-[#f9e8b2] shadow-[0_0_0_9999px_rgba(0,0,0,0.42),0_0_28px_rgba(241,217,138,0.88)]">
            <span className="text-3xl animate-bounce drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]" aria-hidden="true">
              👆
            </span>
            <span className="mt-2 rounded-full border border-[#f9e8b2] bg-[#2a070c]/95 px-3 py-1 text-[11px] font-medium text-[#f9e8b2] shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
              कार्ड पर स्पर्श करें — भाव पढ़ें व भजन सुनें 🎵
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
