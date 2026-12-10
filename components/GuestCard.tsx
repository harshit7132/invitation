"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Guest } from "@/data/guests";

interface GuestCardProps {
  guest: Guest;
  isActive: boolean;
  onToggle: () => void;
  size?: "speaker" | "saint";
}

export function GuestCard({
  guest,
  isActive,
  onToggle,
  size = "saint",
}: GuestCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const hasName = guest.name.trim().length > 0;
  const hasRole = Boolean(guest.role && guest.role.trim().length > 0);
  const hasTitle = guest.title.trim().length > 0;
  const showFallback = !guest.image || imgFailed;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const lx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ly = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--ltx", Math.max(-1, Math.min(1, lx)).toFixed(3));
    el.style.setProperty("--lty", Math.max(-1, Math.min(1, ly)).toFixed(3));
  };

  const resetLocalTilt = () => {
    const el = btnRef.current;
    if (!el) return;
    el.style.setProperty("--ltx", "0");
    el.style.setProperty("--lty", "0");
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center ${
        size === "saint" && isActive ? "z-40" : "z-[2]"
      }`}
    >
      <button
        ref={btnRef}
        type="button"
        onClick={
          size === "saint"
            ? (e) => {
                e.currentTarget.blur();
                resetLocalTilt();
                onToggle?.();
              }
            : undefined
        }
        onPointerMove={handlePointerMove}
        onPointerUp={resetLocalTilt}
        onPointerLeave={resetLocalTilt}
        onPointerCancel={resetLocalTilt}
        aria-pressed={size === "saint" ? isActive : undefined}
        aria-label={hasName ? guest.name : `संत चित्र ${guest.id}`}
        className={`guest-card group relative w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none ${
          size === "speaker"
            ? "max-w-[154px] sm:max-w-[184px] transition-transform duration-200 active:scale-95"
            : "max-w-[94px] min-[375px]:max-w-[106px] sm:max-w-[128px]"
        } ${size === "saint" && isActive ? "active z-30" : "z-[2]"}`}
      >
        {/* Uniform 941:1672 spatial portrait stage (single clean image, no overlaid jharokha frame) */}
        <div className="guest-stage relative w-full aspect-[941/1672]">
          {showFallback ? (
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-t-[999px] rounded-b-lg border-2 border-[#d4aa4d] bg-[radial-gradient(circle_at_50%_35%,#8d2833_0%,#541118_58%,#2c060b_100%)] p-4 shadow-[inset_0_0_0_5px_rgba(241,217,138,0.22),inset_0_0_24px_rgba(241,217,138,0.16)]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#f1d98a]/45 bg-[#3d0a11]/70">
                <svg
                  viewBox="0 0 64 64"
                  className="h-10 w-10 text-[#f1d98a]/85"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  aria-hidden="true"
                >
                  <path d="M32 12c4.5 8 4.5 16 0 22-4.5-6-4.5-14 0-22z" />
                  <path d="M32 34c6-6 14-6 20-2-4 6-12 8-20 2z" />
                  <path d="M32 34c-6-6-14-6-20-2 4 6 12 8 20 2z" />
                  <path d="M20 44h24M24 50h16" strokeLinecap="round" />
                </svg>
              </div>
              <span className="mt-3 text-[11px] text-[#f1d98a]/80">
                ॥ श्री राधा ॥
              </span>
            </div>
          ) : (
            <div className="guest-person relative flex h-full w-full items-end">
              <Image
                src={guest.image}
                alt={hasName ? guest.name : ""}
                width={guest.width}
                height={guest.height}
                sizes={size === "speaker" ? "184px" : "136px"}
                onError={() => setImgFailed(true)}
                className={`h-full w-full select-none object-contain ${
                  size === "speaker" && guest.image.includes("guest-09")
                    ? "object-bottom scale-[0.84] origin-bottom"
                    : size === "speaker" && guest.image.includes("speaker-01")
                      ? "object-bottom scale-[0.96] origin-bottom"
                      : size === "speaker" && guest.image.includes("speaker-02")
                        ? "object-bottom scale-[0.94] origin-bottom"
                        : "object-bottom"
                }`}
                priority={size === "speaker"}
              />
            </div>
          )}
        </div>
      </button>

      {size === "saint" && isActive && hasName && (
        <div className="pointer-events-none absolute top-[calc(100%-6px)] left-1/2 z-50 w-[116%] sm:w-[128%] -translate-x-1/2">
          <div className="animate-nameplate-in flex w-full flex-col items-center justify-center rounded-lg border border-[#f1d98a]/85 bg-gradient-to-b from-[#4a0e15] to-[#240509] px-1.5 py-1 text-center text-[10px] sm:text-[11.5px] font-medium leading-snug text-[#f9e8b2] shadow-[0_12px_28px_rgba(0,0,0,0.85),0_0_16px_rgba(241,217,138,0.28)] sm:px-2 sm:py-1.5">
            {guest.name}
          </div>
        </div>
      )}

      {size === "speaker" && (hasRole || hasName || hasTitle) && (
        <div className="mt-2 flex min-h-[76px] w-full flex-1 flex-col items-center justify-center rounded-lg border border-[#c9a24a]/65 bg-gradient-to-b from-[#541118]/95 to-[#33080d]/98 px-1.5 py-1.5 text-center text-xs leading-snug shadow-[0_6px_14px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(241,217,138,0.16)] sm:px-2">
          {hasRole && (
            <span className="mb-1 inline-block rounded-full border border-[#f1d98a]/45 bg-[#2a070c]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#f1d98a]">
              {guest.role}
            </span>
          )}
          {hasName && (
            <div
              className={
                hasTitle
                  ? "text-[11px] sm:text-xs font-medium text-[#f5ebd4]/90"
                  : "font-normal text-[#f1d98a]"
              }
            >
              {guest.name}
            </div>
          )}
          {hasTitle &&
            (guest.title.includes(" · ") ? (
              <>
                <div className="font-display mt-1 text-[15px] sm:text-[17px] leading-tight text-[#f9e8b2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
                  {guest.title.split(" · ")[0]}
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] text-[#f1d98a]/90">
                  {guest.title.split(" · ")[1]}
                </div>
              </>
            ) : (
              <div className="mt-0.5 text-[10px] text-[#f3e9d2]/90">
                {guest.title}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
