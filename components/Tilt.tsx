"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface TiltContextValue {
  enabled: boolean;
}

const TiltContext = createContext<TiltContextValue>({ enabled: false });

export function useTilt() {
  return useContext(TiltContext);
}

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

interface DeviceOrientationEventWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}

export function Tilt({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
      root.style.setProperty("--tx", "0");
      root.style.setProperty("--ty", "0");
      setEnabled(false);
      return;
    }

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;

      const settled = Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002;
      if (settled) {
        cx = tx;
        cy = ty;
        rafId = 0;
      } else {
        rafId = requestAnimationFrame(loop);
      }

      root.style.setProperty("--tx", cx.toFixed(3));
      root.style.setProperty("--ty", cy.toFixed(3));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = clamp((e.clientX / window.innerWidth - 0.5) * 2);
      ty = clamp((e.clientY / window.innerHeight - 0.5) * 2);
      scheduleTick();
    };

    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = clamp(e.gamma / 25);
      ty = clamp((e.beta - 45) / 25);
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const doe =
      typeof DeviceOrientationEvent !== "undefined"
        ? (DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission)
        : undefined;

    if (doe && typeof doe.requestPermission !== "function" && typeof window !== "undefined") {
      window.addEventListener("deviceorientation", onTilt, { passive: true });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, []);

  return (
    <TiltContext.Provider value={{ enabled }}>
      {children}
    </TiltContext.Provider>
  );
}
