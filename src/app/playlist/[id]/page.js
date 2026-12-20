"use client";

import { useParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import {
  Play,
  Music2,
  Trash2,
  ArrowLeft,
  Pencil,
  ListMusic,
} from "lucide-react";

import usePlayerStore from "@/store/playerStore";

function PlaylistContent() {
  const { id } = useParams();
  const router = useRouter();

  const playlists = usePlayerStore((state) => state.playlists);
  const tracks = usePlayerStore((state) => state.tracks);

  const playTrack = usePlayerStore((state) => state.playTrack);
  const clearQueue = usePlayerStore((state) => state.clearQueue);
  const addToQueue = usePlayerStore((state) => state.addToQueue);

  const renamePlaylist = usePlayerStore(
    (state) => state.renamePlaylist
  );

  const deletePlaylist = usePlayerStore(
    (state) => state.deletePlaylist
  );

  const removeFromPlaylist = usePlayerStore(
    (state) => state.removeFromPlaylist
  );

  const playlist = playlists.find((item) => item.id === id);

  if (!playlist) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <Music2 size={55} className="mb-4 text-cyan-400" />

        <h1 className="text-2xl font-bold text-white">
          Playlist not found
        </h1>

        <button
          onClick={() => router.push("/")}
          className="mt-5 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#0B0F19] transition hover:bg-cyan-300"
        >
          Go Home
        </button>
      </div>
    );
  }

  const handlePlay = (track) => {
    const index = tracks.findIndex(
      (item) => item.id === track.id
    );

    if (index !== -1) {
      playTrack(index);
    }
  };

  const handlePlayAll = () => {
    if (playlist.tracks.length === 0) return;

    const firstTrackIndex = tracks.findIndex(
      (item) => item.id === playlist.tracks[0].id
    );

    if (firstTrackIndex === -1) return;

    clearQueue();

    playlist.tracks.forEach((track) => {
      addToQueue(track);
    });

    playTrack(firstTrackIndex);
  };

  const handleRename = () => {
    const newName = window.prompt(
      "Enter your new playlist name:",
      playlist.name
    );

    if (newName === null) return;

    if (!newName.trim()) {
      alert("Playlist name cannot be empty.");
      return;
    }

    renamePlaylist(playlist.id, newName.trim());
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${playlist.name}"?`
    );

    if (!confirmed) return;

    deletePlaylist(playlist.id);
    router.push("/");
  };

  const handleRemoveSong = (trackId) => {
    removeFromPlaylist(playlist.id, trackId);
  };

  return (
    <div className="space-y-7 px-4 py-5 sm:space-y-8 sm:px-5 sm:py-7 lg:px-8 lg:py-8">

      {/* BACK BUTTON */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* PLAYLIST HEADER */}
      <section className="flex flex-col gap-5 rounded-2xl bg-gradient-to-br from-cyan-900 via-indigo-900 to-violet-900 p-5 sm:gap-6 sm:p-7 md:flex-row md:items-end md:p-8">

        <div className="flex h-32 w-32 shrink-0 items-center justify-center self-center rounded-xl bg-white/10 sm:h-40 sm:w-40 md:self-auto">
          <Music2
            size={65}
            className="text-white sm:h-[75px] sm:w-[75px]"
          />
        </div>

        <div className="min-w-0 flex-1 text-center md:text-left">
          <p className="text-xs font-medium uppercase tracking-widest text-cyan-300 sm:text-sm">
            Your Playlist
          </p>

          <h1 className="mt-3 break-words text-2xl font-bold text-white sm:text-3xl md:text-5xl">
            {playlist.name}
          </h1>

          <p className="mt-3 text-sm text-gray-300">
            {playlist.tracks.length} songs
          </p>

          {/* PLAYLIST ACTIONS */}
          <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3 md:justify-start">

            <button
              onClick={handlePlayAll}
              disabled={playlist.tracks.length === 0}
              className="flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#0B0F19] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40 sm:px-6 sm:py-3"
            >
              <Play size={17} fill="currentColor" />
              Play All
            </button>

            <button
              onClick={handleRename}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20 sm:px-5 sm:py-3"
            >
              <Pencil size={15} />
              Rename
            </button>

            <button
              onClick={handleDelete}
              className="flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/20 sm:px-5 sm:py-3"
            >
              <Trash2 size={15} />
              Delete
            </button>

          </div>
        </div>
      </section>

      {/* SONG LIST */}
      <section>
        <div className="mb-4 flex items-center gap-3 sm:mb-5">
          <ListMusic size={22} className="text-cyan-400" />

          <h2 className="text-lg font-bold text-white sm:text-xl">
            Playlist Songs
          </h2>
        </div>

        {playlist.tracks.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-[#111827] px-5 py-10 text-center sm:p-10">
            <Music2
              size={40}
              className="mx-auto text-gray-500"
            />

            <p className="mt-4 font-medium text-gray-300">
              This playlist is empty.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Add songs using the three-dot menu on the home page.
            </p>

            <button
              onClick={() => router.push("/")}
              className="mt-5 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#0B0F19] transition hover:bg-cyan-300"
            >
              Discover Music
            </button>
          </div>
        ) : (
          <div className="space-y-2.5 sm:space-y-3">
            {playlist.tracks.map((track, index) => (
              <div
                key={track.id}
                className="flex min-w-0 items-center gap-2.5 rounded-xl bg-[#111827] p-2.5 transition hover:bg-[#1F2937] sm:gap-4 sm:p-3"
              >
                <span className="w-4 shrink-0 text-center text-xs text-gray-500 sm:w-5 sm:text-sm">
                  {index + 1}
                </span>

                <img
                  src={`https://i.ytimg.com/vi/${track.youtubeId}/default.jpg`}
                  alt={track.title}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover sm:h-12 sm:w-12"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium text-white sm:text-base">
                    {track.title}
                  </h3>

                  <p className="truncate text-xs text-gray-400 sm:text-sm">
                    {track.artist}
                  </p>
                </div>

                <button
                  onClick={() => handlePlay(track)}
                  className="shrink-0 rounded-full p-2 text-cyan-400 transition hover:bg-cyan-400/10"
                  title="Play song"
                  aria-label={`Play ${track.title}`}
                >
                  <Play size={18} fill="currentColor" />
                </button>

                <button
                  onClick={() => handleRemoveSong(track.id)}
                  className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                  title="Remove song"
                  aria-label={`Remove ${track.title} from playlist`}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
export default function PlaylistPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center text-gray-400">
          Loading playlist...
        </div>
      }
    >
      <PlaylistContent />
    </Suspense>
  );
}