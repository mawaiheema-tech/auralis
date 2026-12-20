"use client";

import { useParams, useRouter } from "next/navigation";
import { Play, ArrowLeft, Music2 } from "lucide-react";
import usePlayerStore from "@/store/playerStore";
import { Suspense } from "react";

function ArtistContent() {
  const params = useParams();
  const router = useRouter();

  const tracks = usePlayerStore((state) => state.tracks);
  const playTrack = usePlayerStore((state) => state.playTrack);
  const addToQueue = usePlayerStore((state) => state.addToQueue);

  const artistName = decodeURIComponent(params.name);

  const artistTracks = tracks.filter(
    (track) => track.artist.toLowerCase() === artistName.toLowerCase()
  );

  const playAll = () => {
    if (!artistTracks.length) return;

    const firstTrack = artistTracks[0];
    const index = tracks.findIndex((track) => track.id === firstTrack.id);

    playTrack(index);

    artistTracks.slice(1).forEach((track) => {
      addToQueue(track);
    });
  };

  if (!artistTracks.length) {
    return (
      <div className="p-8 text-center text-white">
        <h1 className="text-2xl font-bold">Artist not found</h1>
        <button
          onClick={() => router.back()}
          className="mt-5 text-cyan-400"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-8 p-6 text-white md:p-10">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan-400"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <section className="flex flex-col items-center gap-6 rounded-2xl bg-gradient-to-br from-cyan-900 to-violet-950 p-8 sm:flex-row sm:items-end">
        <div className="flex h-40 w-40 items-center justify-center rounded-full bg-white/10">
          <Music2 size={65} className="text-cyan-300" />
        </div>

        <div>
          <p className="text-sm text-cyan-300">ARTIST</p>
          <h1 className="mt-2 text-4xl font-bold md:text-6xl">
            {artistName}
          </h1>
          <p className="mt-3 text-gray-300">
            {artistTracks.length} songs in Auralis
          </p>

          <button
            onClick={playAll}
            className="mt-5 flex items-center gap-2 rounded-full bg-cyan-400 px-7 py-3 font-semibold text-slate-950 transition hover:scale-105"
          >
            <Play size={19} fill="currentColor" />
            Play All
          </button>
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold">Popular Songs</h2>

        <div className="space-y-3">
          {artistTracks.map((track, index) => {
            const trackIndex = tracks.findIndex(
              (item) => item.id === track.id
            );

            return (
              <div
                key={track.id}
                className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-[#1F2937]"
              >
                <span className="w-5 text-gray-500">{index + 1}</span>

                <img
                  src={`https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`}
                  alt={track.title}
                  className="h-14 w-14 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{track.title}</h3>
                  <p className="text-sm text-gray-400">{track.artist}</p>
                </div>

                <button
                  onClick={() => playTrack(trackIndex)}
                  className="rounded-full bg-cyan-400 p-3 text-slate-950 hover:scale-105"
                  aria-label={`Play ${track.title}`}
                >
                  <Play size={17} fill="currentColor" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
export default function ArtistPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F19] p-8 text-white">
          Loading artist...
        </div>
      }
    >
      <ArtistContent />
    </Suspense>
  );
}