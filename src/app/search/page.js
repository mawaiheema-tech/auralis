"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import {
  Search,
  Play,
  Music2,
  Plus,
  Headphones,
  X,
} from "lucide-react";

import usePlayerStore from "@/store/playerStore";

function SearchContent() {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [selectedTrack, setSelectedTrack] = useState(null);

  const tracks = usePlayerStore((state) => state.tracks);
  const playlists = usePlayerStore((state) => state.playlists);
  const playTrack = usePlayerStore((state) => state.playTrack);
  const addToPlaylist = usePlayerStore(
    (state) => state.addToPlaylist
  );

  // Read search query from the URL
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Filter songs
  const filteredTracks = tracks.filter((track) => {
    const searchText = query.toLowerCase().trim();

    return (
      track.title.toLowerCase().includes(searchText) ||
      track.artist.toLowerCase().includes(searchText)
    );
  });

  // Play selected song
  const handlePlay = (track) => {
    const index = tracks.findIndex(
      (item) => item.id === track.id
    );

    if (index !== -1) {
      playTrack(index);
    }
  };

  // Add song to playlist
  const handleAddToPlaylist = (playlist, track) => {
    const alreadyExists = playlist.tracks.some(
      (item) => item.id === track.id
    );

    if (alreadyExists) {
      setMessage(`"${track.title}" is already in ${playlist.name}.`);
    } else {
      addToPlaylist(playlist.id, track);
      setMessage(`Added "${track.title}" to ${playlist.name}.`);
    }

    setSelectedTrack(null);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  return (
    <div className="min-h-screen space-y-8 px-4 py-5 sm:px-5 sm:py-7 lg:px-8 lg:py-8">

      {/* PAGE HEADER */}
      <section>
        <p className="text-xs font-medium uppercase tracking-[3px] text-cyan-400 sm:text-sm">
          Discover Music
        </p>

        <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
          Search
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Find your favourite songs and artists.
        </p>
      </section>

      {/* SEARCH BAR */}
      <section>
        <div className="relative w-full max-w-3xl">
          <Search
            size={21}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
          />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to listen to?"
            className="w-full rounded-2xl border border-white/10 bg-[#111827] py-4 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-400 sm:py-5 sm:text-base"
          />

          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </section>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="max-w-3xl rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-300">
          {message}
        </div>
      )}

      {/* SEARCH RESULTS */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white sm:text-xl">
            {query ? "Search Results" : "All Songs"}
          </h2>

          <span className="shrink-0 text-xs text-gray-500 sm:text-sm">
            {filteredTracks.length} songs
          </span>
        </div>

        {filteredTracks.length === 0 ? (
          <div className="rounded-2xl border border-white/5 bg-[#111827] p-8 text-center sm:p-12">
            <Music2
              size={42}
              className="mx-auto text-gray-500"
            />

            <h3 className="mt-4 text-lg font-semibold text-white">
              No songs found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try searching with another song or artist name.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTracks.map((track) => (
              <div
                key={track.id}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.04] bg-[#111827] p-3 transition hover:border-cyan-400/20 hover:bg-[#1F2937] sm:gap-4"
              >
                {/* THUMBNAIL */}
                <img
                  src={`https://i.ytimg.com/vi/${track.youtubeId}/default.jpg`}
                  alt={track.title}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover sm:h-14 sm:w-14"
                />

                {/* SONG DETAILS */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                    {track.title}
                  </h3>

                  <p className="truncate text-xs text-gray-400 sm:text-sm">
                    {track.artist}
                  </p>
                </div>

                {/* ADD TO PLAYLIST */}
                <div className="relative shrink-0">
                  <button
                    onClick={() =>
                      setSelectedTrack(
                        selectedTrack?.id === track.id
                          ? null
                          : track
                      )
                    }
                    className="rounded-full p-2 text-gray-400 transition hover:bg-cyan-400/10 hover:text-cyan-400"
                    title="Add to playlist"
                    aria-label={`Add ${track.title} to playlist`}
                  >
                    <Plus size={19} />
                  </button>

                  {selectedTrack?.id === track.id && (
                    <div className="absolute right-0 top-12 z-30 w-48 rounded-xl border border-white/10 bg-[#1F2937] p-2 shadow-xl sm:w-52">
                      <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Add to playlist
                      </p>

                      {playlists.length === 0 ? (
                        <p className="px-3 py-2 text-xs text-gray-400">
                          Create a playlist first.
                        </p>
                      ) : (
                        <div className="max-h-48 overflow-y-auto">
                          {playlists.map((playlist) => (
                            <button
                              key={playlist.id}
                              onClick={() =>
                                handleAddToPlaylist(
                                  playlist,
                                  track
                                )
                              }
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white/10 hover:text-cyan-400"
                            >
                              <Music2
                                size={15}
                                className="shrink-0"
                              />

                              <span className="truncate">
                                {playlist.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* PLAY BUTTON */}
                <button
                  onClick={() => handlePlay(track)}
                  className="shrink-0 rounded-full bg-cyan-400 p-2.5 text-[#0B0F19] transition hover:scale-105 hover:bg-cyan-300 sm:p-3"
                  title="Play song"
                  aria-label={`Play ${track.title}`}
                >
                  <Play
                    size={16}
                    fill="currentColor"
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SEARCH FOOTER */}
      <section className="flex items-center gap-3 rounded-2xl border border-violet-500/10 bg-gradient-to-r from-violet-600/10 to-cyan-500/10 p-4 sm:gap-4 sm:p-5">
        <Headphones
          size={25}
          className="shrink-0 text-violet-400"
        />

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white sm:text-base">
            Your music, your moments.
          </h3>

          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            Discover and enjoy your favourite tracks with Auralis.
          </p>
        </div>
      </section>

    </div>
  );
}

// SEARCH PAGE
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F19] p-8 text-white">
          Loading search...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}