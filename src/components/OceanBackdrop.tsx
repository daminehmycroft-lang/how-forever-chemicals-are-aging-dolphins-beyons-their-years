import type { CSSProperties } from "react";

const BUBBLES = [
  { left: "6%", size: 10, duration: "13s", delay: "0s" },
  { left: "14%", size: 18, duration: "17s", delay: "2s" },
  { left: "23%", size: 8, duration: "12s", delay: "4s" },
  { left: "34%", size: 14, duration: "16s", delay: "1s" },
  { left: "46%", size: 9, duration: "14s", delay: "6s" },
  { left: "58%", size: 20, duration: "19s", delay: "3s" },
  { left: "68%", size: 11, duration: "15s", delay: "5s" },
  { left: "77%", size: 16, duration: "18s", delay: "0.5s" },
  { left: "86%", size: 12, duration: "13.5s", delay: "7s" },
  { left: "93%", size: 8, duration: "11.5s", delay: "2.5s" },
];

export function OceanBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Multi-depth oceanic gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(20, 184, 166, 0.22) 0%, rgba(6, 55, 86, 0.45) 42%, #041526 100%)",
        }}
      />

      {/* Subtle lavender bioluminescence deep glow */}
      <div
        className="animate-caustic absolute -top-24 left-1/4 h-[520px] w-[680px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, rgba(167, 139, 250, 0.09) 55%, transparent 78%)",
        }}
      />

      {/* Subtle coral twilight glow near lower reef depth */}
      <div
        className="absolute bottom-0 right-1/6 h-[420px] w-[540px] rounded-full blur-[120px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(251, 113, 133, 0.14) 0%, rgba(167, 139, 250, 0.1) 50%, transparent 78%)",
        }}
      />

      {/* Rising underwater bubbles */}
      {BUBBLES.map((b, idx) => (
        <span
          key={idx}
          className="animate-bubble absolute -bottom-8 rounded-full border border-cyan-200/35 bg-cyan-300/10"
          style={
            {
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              "--bubble-duration": b.duration,
              "--bubble-delay": b.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
