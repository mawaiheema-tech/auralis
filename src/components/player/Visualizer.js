"use client";

import usePlayerStore from "@/store/playerStore";

export default function Visualizer() {
  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const bars = Array.from({ length: 64 });

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#080d1c] via-[#10172c] to-[#160d2b] px-4">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[70px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[60px]" />

      {/* Visualizer bars */}
      <div className="relative z-10 flex h-full w-full items-center justify-center gap-[3px]">
        {bars.map((_, index) => {
          const center = Math.abs(index - 31.5);
          const height = Math.max(12, 95 - center * 2.5);

          return (
            <div
              key={index}
              className={`auralis-bar ${isPlaying ? "auralis-active" : ""}`}
              style={{
                height: `${height}%`,
                animationDelay: `${index * 0.025}s`,
                animationDuration: `${0.5 + (index % 7) * 0.13}s`,
                opacity: 1 - center * 0.018,
              }}
            />
          );
        })}
      </div>

      {/* Status */}
      <div className="absolute bottom-3 left-4 flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            isPlaying
              ? "animate-pulse bg-cyan-400 shadow-[0_0_10px_#06b6d4]"
              : "bg-gray-500"
          }`}
        />

        <span className="text-[9px] font-semibold tracking-[3px] text-gray-400">
          {isPlaying ? "NOW VISUALIZING" : "VISUALIZER PAUSED"}
        </span>
      </div>

      <style jsx>{`
        .auralis-bar {
          flex: 1;
          max-width: 7px;
          min-width: 2px;
          border-radius: 20px;
          background: linear-gradient(
            to top,
            #06b6d4 0%,
            #3b82f6 45%,
            #8b5cf6 80%,
            #c084fc 100%
          );
          transform: scaleY(0.12);
          transform-origin: center;
          box-shadow: 0 0 8px rgba(6, 182, 212, 0.35);
          transition: transform 0.3s ease;
        }

        .auralis-active {
          animation: auralisWave ease-in-out infinite alternate;
        }

        @keyframes auralisWave {
          0% {
            transform: scaleY(0.12);
            filter: brightness(0.7);
          }

          35% {
            transform: scaleY(0.65);
            filter: brightness(1.2);
          }

          70% {
            transform: scaleY(0.35);
            filter: brightness(1.5);
          }

          100% {
            transform: scaleY(1);
            filter: brightness(1.8);
          }
        }
      `}</style>
    </div>
  );
}