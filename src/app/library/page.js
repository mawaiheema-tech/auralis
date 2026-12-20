"use client";

import Link from "next/link";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import {
  Music2,
  Play,
  Plus,
  Library,
  Headphones,
  Heart,
} from "lucide-react";

import usePlayerStore from "@/store/playerStore";

function LibraryContent() {
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState("All");

  const playlists = usePlayerStore((state) => state.playlists);
  const tracks = usePlayerStore((state) => state.tracks);
  const likedSongs = usePlayerStore((state) => state.likedSongs);
  const playTrack = usePlayerStore((state) => state.playTrack);

  const tabs = ["All", "Playlists", "Songs", "Liked"];

  useEffect(() => {
    const tab = searchParams.get("tab");
    setActiveTab(tab === "liked" ? "Liked" : "All");
  }, [searchParams]);

  const handlePlay = (track) => {
    const index = tracks.findIndex((item) => item.id === track.id);

    if (index !== -1) {
      playTrack(index);
    }
  };

  const SongRow = ({ track, isLiked = false }) => (
    <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#111827] p-2.5 transition hover:bg-[#1F2937] sm:gap-4 sm:p-3">
      <img
        src={`https://i.ytimg.com/vi/${track.youtubeId}/default.jpg`}
        alt={track.title}
        className="h-11 w-11 shrink-0 rounded-lg object-cover sm:h-14 sm:w-14"
      />

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-white sm:text-base">
          {track.title}
        </h3>

        <p className="truncate text-xs text-gray-400 sm:text-sm">
          {track.artist}
        </p>
      </div>

      {isLiked && (
        <Heart
          size={17}
          fill="currentColor"
          className="shrink-0 text-cyan-400"
        />
      )}

      <button
        onClick={() => handlePlay(track)}
        className="shrink-0 rounded-full bg-cyan-400 p-2.5 text-[#0B0F19] transition hover:scale-105 hover:bg-cyan-300 sm:p-3"
        title="Play song"
        aria-label={`Play ${track.title}`}
      >
        <Play size={16} fill="currentColor" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen space-y-7 px-4 py-5 sm:space-y-8 sm:px-5 sm:py-7 lg:px-8 lg:py-8">

      {/* HEADER */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[3px] text-cyan-400 sm:text-sm">
            Your Music Collection
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            {activeTab === "Liked" ? "Liked Songs" : "Your Library"}
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            {activeTab === "Liked"
              ? "All the songs you love, together."
              : "Everything you love, all in one place."}
          </p>
        </div>

        {activeTab !== "Liked" && (
          <button
            onClick={() =>
              window.dispatchEvent(
                new Event("auralis:create-playlist")
              )
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#0B0F19] transition hover:bg-cyan-300 sm:w-auto"
          >
            <Plus size={19} />
            Create Playlist
          </button>
        )}
      </div>

      {/* TABS */}
      <div className="overflow-x-auto border-b border-white/10 pb-4">
        <div className="flex min-w-max gap-2 sm:gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition sm:px-5 sm:text-sm ${
                activeTab === tab
                  ? "bg-cyan-400 text-[#0B0F19]"
                  : "bg-[#1F2937] text-gray-400 hover:text-white"
              }`}
            >
              {tab === "Liked" && (
                <Heart size={14} className="mr-2 inline" />
              )}
              {tab === "Liked" ? "Liked Songs" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* PLAYLISTS */}
      {(activeTab === "All" || activeTab === "Playlists") && (
        <section>
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
            <h2 className="text-lg font-bold text-white sm:text-xl">
              Your Playlists
            </h2>

            <span className="text-xs text-gray-500 sm:text-sm">
              {playlists.length} playlists
            </span>
          </div>

          {playlists.length === 0 ? (
            <div className="rounded-2xl border border-white/5 bg-[#111827] p-7 text-center sm:p-10">
              <Library
                size={42}
                className="mx-auto text-gray-500"
              />

              <h3 className="mt-4 font-semibold text-white">
                No playlists yet
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Create your first playlist and start collecting music.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {playlists.map((playlist) => (
                <Link
                  href={`/playlist/${playlist.id}`}
                  key={playlist.id}
                  className="group min-w-0 rounded-2xl border border-white/5 bg-[#111827] p-3 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#1F2937] sm:p-4"
                >
                  <div className="flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-600/40">
                    <Music2
                      size={40}
                      className="text-white transition group-hover:scale-110 sm:h-[55px] sm:w-[55px]"
                    />
                  </div>

                  <h3 className="mt-3 truncate text-sm font-semibold text-white sm:mt-4 sm:text-base">
                    {playlist.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                    {playlist.tracks.length} songs
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ALL SONGS */}
      {(activeTab === "All" || activeTab === "Songs") && (
        <section>
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
            <h2 className="text-lg font-bold text-white sm:text-xl">
              Your Music
            </h2>

            <span className="text-xs text-gray-500 sm:text-sm">
              {tracks.length} songs
            </span>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {tracks.map((track) => (
              <SongRow key={track.id} track={track} />
            ))}
          </div>
        </section>
      )}

      {/* LIKED SONGS */}
      {activeTab === "Liked" && (
        <section>
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white sm:text-xl">
              <Heart
                size={20}
                className="shrink-0 text-cyan-400"
              />
              Your Favourite Tracks
            </h2>

            <span className="shrink-0 text-xs text-gray-500 sm:text-sm">
              {likedSongs.length} songs
            </span>
          </div>

          {likedSongs.length === 0 ? (
            <div className="rounded-2xl border border-white/5 bg-[#111827] p-8 text-center sm:p-12">
              <Heart
                size={45}
                className="mx-auto text-gray-500"
              />

              <h3 className="mt-4 font-semibold text-white">
                No liked songs yet
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Tap the heart button while playing a song to save it here.
              </p>

              <Link
                href="/"
                className="mt-5 inline-block rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#0B0F19] transition hover:bg-cyan-300"
              >
                Discover Music
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5 sm:space-y-3">
              {likedSongs.map((track) => (
                <SongRow
                  key={track.id}
                  track={track}
                  isLiked={true}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* FOOTER */}
      <div className="flex items-center gap-3 rounded-2xl border border-violet-500/10 bg-gradient-to-r from-violet-600/10 to-cyan-500/10 p-4 sm:p-5">
        <Headphones
          size={25}
          className="shrink-0 text-violet-400"
        />

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white sm:text-base">
            Your music. Your collection.
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Keep all your favourite music together with Auralis.
          </p>
        </div>
      </div>

    </div>
  );
}

export default function LibraryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F19] p-8 text-white">
          Loading your library...
        </div>
      }
    >
      <LibraryContent />
    </Suspense>
  );
}