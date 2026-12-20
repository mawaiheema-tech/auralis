"use client";

import { useEffect, useRef } from "react";
import { Music2 } from "lucide-react";

import usePlayerStore from "@/store/playerStore";
import lyrics from "@/data/lyrics";

export default function Lyrics() {
  const currentTrackIndex = usePlayerStore(
    (state) => state.currentTrackIndex
  );

  const currentTime = usePlayerStore(
    (state) => state.currentTime
  );

  const currentTrack = usePlayerStore(
    (state) => state.tracks[state.currentTrackIndex]
  );

  const activeLineRef = useRef(null);

  const trackLyrics = lyrics[currentTrack?.id] || [];

  const activeIndex = trackLyrics.reduce(
    (active, line, index) =>
      currentTime >= line.time ? index : active,
    -1
  );

  useEffect(() => {
    activeLineRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [activeIndex, currentTrackIndex]);

  if (!trackLyrics.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#111827] p-8 text-center">
        <Music2
          size={32}
          className="mx-auto mb-3 text-cyan-400"
        />

        <h3 className="font-semibold text-white">
          Lyrics unavailable
        </h3>

        <p className="mt-2 text-sm text-gray-400">
          Lyrics for this song haven't been added yet.
        </p>
      </div>
    );
  }

  return (
    <div className="max-h-[300px] overflow-y-auto rounded-2xl border border-white/10 bg-[#111827] p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-white">
          Lyrics
        </h3>

        <p className="mt-1 text-sm text-gray-400">
          {currentTrack.title} · {currentTrack.artist}
        </p>
      </div>

      <div className="space-y-6">
        {trackLyrics.map((line, index) => (
          <p
            key={`${currentTrack.id}-${index}`}
            ref={
              index === activeIndex
                ? activeLineRef
                : null
            }
            className={`text-lg font-semibold transition-all duration-300 ${
              index === activeIndex
                ? "scale-[1.02] text-cyan-400"
                : "text-gray-500"
            }`}
          >
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}