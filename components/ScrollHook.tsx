"use client";

import { useEffect } from "react";

const SECTION_IDS = [
  "hero",
  "dates",
  "speakers",
  "parents",
  "saints",
  "darshan",
  "events",
  "rsvp",
  "venue",
];

function getSections(): HTMLElement[] {
  return SECTION_IDS.map((id) => document.getElementById(id)).filter(
    Boolean
  ) as HTMLElement[];
}

export function ScrollHook() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let animating = false;
    let isTouching = false;
    let waitingForWheelPause = false;
    let lastWheelAt = 0;
    let lastAnimEnd = 0;
    let settleTimer: number | null = null;
    let lastWheelDir = 0;
    let wheelAccum = 0;

    const cancelAnim = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      animating = false;
    };

    const animateScrollTo = (targetY: number, duration = 560) => {
      const clampedTarget = Math.max(
        0,
        Math.min(
          document.documentElement.scrollHeight - window.innerHeight,
          Math.round(targetY)
        )
      );
      const startY = window.scrollY;
      const dist = clampedTarget - startY;

      if (Math.abs(dist) < 2) return;

      cancelAnim();

      if (reducedMotion.matches) {
        window.scrollTo(0, clampedTarget);
        lastAnimEnd = performance.now();
        return;
      }

      animating = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        window.scrollTo(0, Math.round(startY + dist * eased));

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = 0;
          animating = false;
          lastAnimEnd = performance.now();
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const getCurrentIndex = (sections: HTMLElement[], scrollY: number, vh: number) => {
      const mid = scrollY + vh * 0.5;
      for (let i = 0; i < sections.length; i++) {
        const top = sections[i].offsetTop;
        const bottom = top + sections[i].offsetHeight;
        if (mid >= top && mid < bottom) return i;
      }
      return Math.max(0, sections.length - 1);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaY) < 4) return;
      if (document.querySelector('[aria-label="शाही निमंत्रण आवरण"]')) return;

      const sections = getSections();
      if (sections.length === 0) return;

      e.preventDefault();

      const now = performance.now();
      const gap = now - lastWheelAt;
      lastWheelAt = now;

      // Clear wheel-stream lock once user stops flicking / trackpad inertia pauses (>= 160ms)
      if (gap >= 160) {
        waitingForWheelPause = false;
        wheelAccum = 0;
      }

      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const dir = e.deltaY > 0 ? 1 : -1;
      const currentIdx = getCurrentIndex(sections, scrollY, vh);
      const current = sections[currentIdx];
      const secTop = current.offsetTop;
      const secBottom = secTop + current.offsetHeight;

      // Inside a section taller than the viewport (e.g., #saints on small screens):
      // Scroll smoothly inside it first, clamping at its top/bottom edge before stepping to next page
      if (current.offsetHeight > vh + 16) {
        if (dir > 0 && scrollY + vh < secBottom - 10) {
          if (animating) return;
          const stepY = Math.min(260, Math.max(120, Math.abs(e.deltaY)));
          animateScrollTo(Math.min(secBottom - vh, scrollY + stepY), 320);
          return;
        }
        if (dir < 0 && scrollY > secTop + 10) {
          if (animating) return;
          const stepY = Math.min(260, Math.max(120, Math.abs(e.deltaY)));
          animateScrollTo(Math.max(secTop, scrollY - stepY), 320);
          return;
        }
      }

      if (animating || waitingForWheelPause) return;

      if (dir !== lastWheelDir) {
        wheelAccum = 0;
        lastWheelDir = dir;
      }
      wheelAccum += Math.abs(e.deltaY);
      if (wheelAccum < 18) return;
      wheelAccum = 0;

      const nextIdx = Math.max(0, Math.min(sections.length - 1, currentIdx + dir));
      if (nextIdx !== currentIdx) {
        waitingForWheelPause = true;
        animateScrollTo(sections[nextIdx].offsetTop, 580);
      } else if (Math.abs(scrollY - secTop) > 10) {
        waitingForWheelPause = true;
        animateScrollTo(secTop, 420);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector('[aria-label="शाही निमंत्रण आवरण"]')) return;

      let dir = 0;
      if (e.key === "ArrowDown" || e.key === "PageDown") dir = 1;
      else if (e.key === "ArrowUp" || e.key === "PageUp") dir = -1;
      if (dir === 0) return;

      const sections = getSections();
      if (sections.length === 0) return;

      e.preventDefault();
      if (animating) return;

      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const idx = getCurrentIndex(sections, scrollY, vh);
      const nextIdx = Math.max(0, Math.min(sections.length - 1, idx + dir));
      if (nextIdx !== idx) {
        animateScrollTo(sections[nextIdx].offsetTop, 560);
      }
    };

    // Seam-based 50% threshold hook for touch / manual scroll release
    const snapAtSeam = () => {
      if (animating || isTouching) return;
      if (performance.now() - lastAnimEnd < 240) return;
      if (document.querySelector('[aria-label="शाही निमंत्रण आवरण"]')) return;

      const sections = getSections();
      if (sections.length < 2) return;

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const mid = scrollY + vh * 0.5;

      for (let i = 0; i < sections.length - 1; i++) {
        const curr = sections[i];
        const next = sections[i + 1];
        const seamY = next.offsetTop;

        // Only act when the seam between page i and page i+1 is straddled inside the viewport
        if (seamY > scrollY + 14 && seamY < scrollY + vh - 14) {
          if (seamY <= mid) {
            // Scrolled >= 50% into the next page -> hook smoothly onto next page
            animateScrollTo(seamY, 440);
          } else {
            // Scrolled < 50% -> hook smoothly back to current page
            const backY = Math.max(curr.offsetTop, seamY - vh);
            animateScrollTo(backY, 440);
          }
          return;
        }
      }
    };

    const onTouchStart = () => {
      isTouching = true;
      cancelAnim();
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };

    const onTouchEnd = () => {
      isTouching = false;
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(snapAtSeam, 140);
    };

    const onScroll = () => {
      if (animating || isTouching) return;
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(snapAtSeam, 150);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnim();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, []);

  return null;
}
