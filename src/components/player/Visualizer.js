"use client";

import usePlayerStore from "@/store/playerStore";

export default function Visualizer() {
  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const bars = Array.from({ length: 40 });

  return (
    <div className="flex h-32 w-full items-center justify-center gap-[3px] overflow-hidden rounded-2xl border border-white/10 bg-[#111827] px-4">
      {bars.map((_, index) => (
        <div
          key={index}
          className={`visualizer-bar ${
            isPlaying ? "visualizer-playing" : ""
          }`}
          style={{
            animationDelay: `${index * 0.045}s`,
            height: `${20 + ((index * 17) % 65)}%`,
          }}
        />
      ))}

      <style jsx>{`
        .visualizer-bar {
          width: 5px;
          min-width: 3px;
          border-radius: 10px;
          background: linear-gradient(
            to top,
            #06b6d4,
            #8b5cf6
          );
          opacity: 0.65;
          transform: scaleY(0.25);
          transform-origin: center;
        }

        .visualizer-playing {
          animation: pulse 0.8s ease-in-out infinite alternate;
        }

        @keyframes pulse {
          from {
            transform: scaleY(0.2);
            opacity: 0.45;
          }

          to {
            transform: scaleY(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}