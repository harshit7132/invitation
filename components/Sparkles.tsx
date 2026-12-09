"use client";

const SPARK_POSITIONS = [
  { left: "14%", top: "20%", delay: "0.2s" },
  { left: "84%", top: "18%", delay: "1.3s" },
  { left: "24%", top: "68%", delay: "2.1s" },
  { left: "78%", top: "74%", delay: "0.9s" },
];

export function Sparkles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
      {SPARK_POSITIONS.map((pos, i) => (
        <i
          key={i}
          className="spark"
          style={{
            left: pos.left,
            top: pos.top,
            animationDelay: pos.delay,
          }}
        />
      ))}
    </div>
  );
}
