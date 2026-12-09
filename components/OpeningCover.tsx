"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { triggerCelebrationBurst } from "@/components/PetalShower";

type Stage = "closed" | "opening" | "expanding" | "fading";

export function OpeningCover() {
  const [stage, setStage] = useState<Stage>("closed");
  const [dismissed, setDismissed] = useState(false);
  const touchStartY = useRef<number | null>(null);

  const handleOpen = useCallback(() => {
    if (stage !== "closed") return;
    window.scrollTo(0, 0);

    // Stage 1 (0ms -> 1300ms): Unhurried, regal 3D book turn + gentle +50px growth
    setStage("opening");

    // Stage 2 (1320ms -> 2380ms): Open book smoothly glides through the screen
    window.setTimeout(() => {
      setStage("expanding");
    }, 1320);

    // Stage 3 (1880ms -> 2560ms): Smooth cross-fade right as page passes screen edges
    window.setTimeout(() => {
      setStage("fading");
      window.dispatchEvent(new CustomEvent("invitation-opened"));
    }, 1880);

    // Stage 4 (2580ms): #hero is cleanly visible -> dismiss & burst confetti
    window.setTimeout(() => {
      setDismissed(true);
      triggerCelebrationBurst();
    }, 2580);
  }, [stage]);

  // Keep page pinned at top while closed and reset if restored from bfcache
  useEffect(() => {
    if (stage === "closed" && window.scrollY > 0) {
      window.scrollTo(0, 0);
    }

    const onScrollGuard = () => {
      if (stage === "closed" && window.scrollY > 0) {
        window.scrollTo(0, 0);
      }
    };

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setStage("closed");
        setDismissed(false);
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("scroll", onScrollGuard, { passive: true });
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("scroll", onScrollGuard);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [stage]);

  useEffect(() => {
    if (dismissed || stage !== "closed") return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 20) handleOpen();
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      if (Math.abs(touchStartY.current - e.touches[0].clientY) > 35) {
        handleOpen();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [dismissed, stage, handleOpen]);

  if (dismissed) return null;

  const isOpeningOrLater = stage !== "closed";
  const isExpandingOrLater = stage === "expanding" || stage === "fading";
  const isFading = stage === "fading";

  // Continuous scale: 1.0 -> 1.18 while cover turns -> 8.5 sweeping past desktop & mobile edges
  const bookTransform = isExpandingOrLater
    ? "translate3d(0, -18px, 0) scale(8.5)"
    : isOpeningOrLater
      ? "translate3d(0, -18px, 0) scale(1.18)"
      : "translate3d(0, 0, 0) scale(1)";

  const bookTiming = isExpandingOrLater
    ? "transform 1050ms cubic-bezier(0.32, 0.08, 0.45, 1)"
    : "transform 1250ms cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="शाही निमंत्रण आवरण"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-[#190509] will-change-[opacity]"
      style={{
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? "none" : "auto",
        transition: "opacity 680ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Warm Illuminated Jodhpur Palace + Top Marigold Garland Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url(/bg-city.webp)] bg-cover bg-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(241,217,138,0.18)_0%,rgba(45,9,14,0.68)_52%,rgba(16,3,6,0.94)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 left-1/2 w-full max-w-[490px] -translate-x-1/2 bg-[url(/garland.webp)] bg-top bg-no-repeat [background-size:100%_auto] opacity-90"
      />

      {/* Interactive 3D Hardcover Royal Invitation Book */}
      <div className="relative z-10 mt-8 flex flex-col items-center px-6">
        <button
          type="button"
          onClick={handleOpen}
          aria-label="निमंत्रण खोलें"
          className="group relative h-[332px] w-[244px] cursor-pointer border-0 bg-transparent p-0 text-left focus:outline-none will-change-transform"
          style={{
            perspective: "1500px",
            transform: bookTransform,
            transition: bookTiming,
          }}
        >
          {/* Subtle glowing aura under the closed book */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(241,217,138,0.2)_0%,transparent_72%)]"
            style={{
              opacity: isOpeningOrLater ? 0 : 1,
              transition: "opacity 350ms ease",
            }}
          />

          {/* Book Right Base Page (Cream Parchment + Gilt Stacked Edges) */}
          <div className="relative h-full w-full rounded-r-xl rounded-l-[4px] border border-[#c9a24a] bg-gradient-to-br from-[#fcf4e1] via-[#f5e6c4] to-[#e7ce96] p-3 shadow-[0_26px_55px_rgba(0,0,0,0.78),5px_5px_0_#d8be85,7px_7px_0_#9b7326]">
            {/* Stacked gilded paper edge lines on right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1.5 right-0 w-[6px] rounded-r-lg border-l border-[#b89242]/50 bg-[repeating-linear-gradient(90deg,#f9eed2_0px,#f9eed2_1px,#cfb06d_1px,#cfb06d_2px)]"
            />

            {/* Inner Cream Page */}
            <div
              className="flex h-full w-full flex-col items-center justify-center rounded-r-lg border border-[#7a1c24]/25 px-4 text-center"
              style={{
                opacity: isExpandingOrLater ? 0 : 1,
                transition: "opacity 280ms ease",
              }}
            >
              <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full border-2 border-[#b88930] bg-[#2a070c] shadow-[0_4px_14px_rgba(122,28,36,0.25)]">
                <Image
                  src="/guests/radha-gopal-murti.webp"
                  alt="श्री राधा गोपाल प्रभु"
                  fill
                  sizes="72px"
                  className="object-cover object-[50%_18%] scale-110"
                />
              </div>
              <p className="mt-3 text-[11px] font-semibold text-[#7a1c24]">
                ॥ श्री राधा ॥
              </p>
              <p className="font-display mt-1 text-lg text-[#4d0f16]">
                सादर आमंत्रण
              </p>
            </div>
          </div>

          {/* Two-Sided 3D Swinging Cover Leaf (Hinged at Left Spine!) */}
          <div
            className="absolute inset-0 origin-left will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              transform: isOpeningOrLater ? "rotateY(-172deg)" : "rotateY(0deg)",
              transition: "transform 1300ms cubic-bezier(0.22, 0.72, 0.3, 1)",
            }}
          >
            {/* Front Face: Royal Maroon Velvet Hardcover */}
            <div
              className="absolute inset-0 rounded-r-xl rounded-l-[4px] border border-[#d6b15c] bg-gradient-to-br from-[#781824] via-[#520c15] to-[#2e050a] p-3.5 shadow-[inset_10px_0_20px_rgba(0,0,0,0.45),0_18px_36px_rgba(0,0,0,0.65)]"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-2.5 w-[2px] bg-gradient-to-b from-[#f1d98a]/40 via-[#c9a24a]/65 to-[#f1d98a]/40"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-r-xl bg-[linear-gradient(125deg,rgba(241,217,138,0.16)_0%,transparent_42%,rgba(0,0,0,0.25)_100%)]"
              />

              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-r-lg border border-[#f1d98a]/65 px-4 text-center shadow-[inset_0_0_0_4px_rgba(46,5,10,0.6),inset_0_0_0_5px_rgba(201,162,74,0.45)]">
                <span className="absolute top-2.5 left-2.5 text-[10px] text-[#f1d98a]/85">❖</span>
                <span className="absolute top-2.5 right-2.5 text-[10px] text-[#f1d98a]/85">❖</span>
                <span className="absolute bottom-2.5 left-2.5 text-[10px] text-[#f1d98a]/85">❖</span>
                <span className="absolute bottom-2.5 right-2.5 text-[10px] text-[#f1d98a]/85">❖</span>

                <p className="text-[11px] font-medium text-[#f1d98a]/85">
                  ॥ श्री राधा ॥
                </p>

                <div className="relative my-3 h-[76px] w-[76px] overflow-hidden rounded-full border-2 border-[#f1d98a]/90 bg-[#3e0910] shadow-[0_0_24px_rgba(241,217,138,0.3)]">
                  <Image
                    src="/guests/radha-gopal-murti.webp"
                    alt="श्री राधा गोपाल प्रभु"
                    fill
                    sizes="76px"
                    priority
                    className="object-cover object-[50%_18%] scale-110"
                  />
                </div>

                <h2 className="font-display text-[1.58rem] leading-tight text-[#f7e4a3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  श्री राधा गोपाल
                  <br />
                  रस महोत्सव
                </h2>

                <div className="my-2 flex items-center gap-2 text-[#c9a24a]">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9a24a]" />
                  <span className="text-[9px]">✦</span>
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#c9a24a]" />
                </div>

                <p className="text-[11px] font-medium text-[#f5ebd4]/90">
                  शाही निमंत्रण पत्र
                </p>
                <p className="mt-1 text-[10px] text-[#f1d98a]/80">
                  26 दिसम्बर – 1 जनवरी · जोधपुर
                </p>
              </div>
            </div>

            {/* Back Face of Swinging Cover: Cream Inner Endpaper */}
            <div
              className="absolute inset-0 rounded-l-xl rounded-r-[4px] border border-[#c9a24a] bg-gradient-to-bl from-[#f7ebd0] via-[#efe0ba] to-[#dfca96] p-4 shadow-[inset_-8px_0_16px_rgba(92,18,26,0.16)]"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div className="flex h-full w-full items-center justify-center rounded-l-lg border border-[#7a1c24]/20">
                <span className="text-xs text-[#7a1c24]/45">
                  ❖
                </span>
              </div>
            </div>
          </div>
        </button>

        {/* Bottom Tap Indicator */}
        <button
          type="button"
          onClick={handleOpen}
          className="mt-7 flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent text-center focus:outline-none"
          style={{
            opacity: isOpeningOrLater ? 0 : 1,
            pointerEvents: isOpeningOrLater ? "none" : "auto",
            transition: "opacity 280ms ease",
          }}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#f1d98a]/65 bg-[#3a0b12]/80 shadow-[0_0_16px_rgba(241,217,138,0.25)]">
            <span
              className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-[#f1d98a]/45"
              style={{ animationDuration: "2.2s" }}
            />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f1d98a]" />
          </span>
          <span className="text-xs font-medium text-[#f1d98a]/95">
            निमंत्रण खोलने के लिए स्पर्श करें
          </span>
        </button>
      </div>
    </div>
  );
}
