"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Play, Music2, Disc3 } from "lucide-react";
import usePlayerStore from "@/store/playerStore";

function AlbumContent() {
  const params = useParams();
  const router = useRouter();

  const tracks = usePlayerStore((state) => state.tracks);
  const playTrack = usePlayerStore((state) => state.playTrack);

  const albumName = decodeURIComponent(params.name);

  // Find songs belonging to this album
  const albumTracks = tracks.filter(
    (track) =>
      track.album?.toLowerCase() === albumName.toLowerCase()
  );

  const playAlbum = () => {
    if (albumTracks.length > 0) {
      const firstTrackIndex = tracks.findIndex(
        (track) => track.id === albumTracks[0].id
      );

      playTrack(firstTrackIndex);
    }
  };

  return (
    <div className="min-h-screen px-6 py-8 text-white md:px-10">
      <button
        onClick={() => router.back()}
        className="mb-8 flex items-center gap-2 text-gray-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 via-[#111827] to-cyan-900/30 p-8 md:flex-row md:items-end">
        <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-700 shadow-2xl">
          <Disc3 size={90} strokeWidth={1.2} />
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Album
          </p>

          <h1 className="mb-3 text-4xl font-bold md:text-6xl">
            {albumName}
          </h1>

          <p className="text-gray-400">
            {albumTracks.length} songs · Auralis
          </p>

          <button
            onClick={playAlbum}
            disabled={albumTracks.length === 0}
            className="mt-6 flex items-center gap-2 rounded-full bg-cyan-500 px-7 py-3 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Play size={19} fill="currentColor" />
            Play Album
          </button>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-2xl font-bold">Songs</h2>

        {albumTracks.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111827] p-8 text-center">
            <Music2 className="mx-auto mb-3 text-gray-500" size={35} />

            <p className="text-gray-300">
              No songs are linked to this album yet.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Album information needs to be added to the song data.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {albumTracks.map((track, index) => {
              const trackIndex = tracks.findIndex(
                (item) => item.id === track.id
              );

              return (
                <button
                  key={track.id}
                  onClick={() => playTrack(trackIndex)}
                  className="flex w-full items-center gap-4 rounded-xl p-4 text-left transition hover:bg-white/5"
                >
                  <span className="w-6 text-gray-500">{index + 1}</span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/30 to-violet-500/30">
                    <Music2 size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{track.title}</p>
                    <p className="truncate text-sm text-gray-400">
                      {track.artist}
                    </p>
                  </div>

                  <Play size={18} className="text-cyan-400" />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default function AlbumPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F19] p-8 text-white">
          Loading album...
        </div>
      }
    >
      <AlbumContent />
    </Suspense>
  );
}