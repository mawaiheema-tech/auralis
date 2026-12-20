"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import {
  Play,
  Music2,
  Headphones,
  MoreVertical,
  Plus,
  Check,
  Clock,
  Sparkles,
} from "lucide-react";

import usePlayerStore from "@/store/playerStore";

// MADE FOR YOU COLLECTIONS
const madeForYou = [
  {
    title: "Daily Mix",
    description: "Your daily dose of music",
    color: "from-cyan-500 to-blue-800",
  },
  {
    title: "Chill Vibes",
    description: "Relax and unwind",
    color: "from-violet-500 to-purple-900",
  },
  {
    title: "Focus Flow",
    description: "Music for productivity",
    color: "from-emerald-500 to-teal-900",
  },
  {
    title: "Night Drive",
    description: "Sounds for late nights",
    color: "from-indigo-600 to-blue-950",
  },
  {
    title: "Feel Good",
    description: "Your happy music collection",
    color: "from-pink-500 to-rose-900",
  },
];

// FEATURED PLAYLISTS
const featuredPlaylists = [
  {
    title: "Find Your Next Favourite Sound.",
    description:
      "Explore new music, discover artists, and create your own vibe.",
    trackIndex: 0,
    color: "from-[#164e63] via-[#312e81] to-[#4c1d95]",
  },
  {
    title: "Feel Every Beat.",
    description:
      "Let the music take over and make every moment unforgettable.",
    trackIndex: 1,
    color: "from-[#831843] via-[#701a75] to-[#312e81]",
  },
  {
    title: "Your Chill Zone Awaits.",
    description:
      "Slow down, relax, and enjoy the sounds that make you feel good.",
    trackIndex: 2,
    color: "from-[#064e3b] via-[#134e4a] to-[#164e63]",
  },
  {
    title: "Turn Up the Volume.",
    description:
      "Discover your next favourite track and keep the energy alive.",
    trackIndex: 3,
    color: "from-[#7c2d12] via-[#9a3412] to-[#581c87]",
  },
  {
    title: "Music Beyond Moments.",
    description:
      "Every song has a story. Find the ones that speak to you.",
    trackIndex: 4,
    color: "from-[#3730a3] via-[#6b21a8] to-[#831843]",
  },
];

// SONG CARD
function SongCard({
  track,
  onPlay,
  playlists,
  addToPlaylist,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [message, setMessage] = useState("");

  const handleAddToPlaylist = (playlist) => {
    const alreadyExists = playlist.tracks.some(
      (item) => item.id === track.id
    );

    if (alreadyExists) {
      setMessage("Already in playlist");

      setTimeout(() => {
        setMessage("");
      }, 2000);

      return;
    }

    addToPlaylist(playlist.id, track);

    setMessage("Added successfully!");
    setShowMenu(false);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <div className="group relative min-w-0 rounded-xl border border-white/5 bg-[#111827] p-2.5 transition duration-300 hover:-translate-y-1 hover:bg-[#1F2937] sm:p-3">

      {/* SONG THUMBNAIL */}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gradient-to-br from-cyan-600 to-violet-900">

        <img
          src={`https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`}
          alt={track.title}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <button
          onClick={onPlay}
          aria-label={`Play ${track.title}`}
          className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-lg transition hover:scale-110 sm:bottom-3 sm:right-3 sm:h-11 sm:w-11 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Play size={18} fill="currentColor" />
        </button>

      </div>

      {/* SONG DETAILS */}
      <h3 className="mt-2 truncate pr-7 text-sm font-semibold text-white sm:mt-3 sm:text-base">
        {track.title}
      </h3>

      <Link
        href={`/artist/${encodeURIComponent(track.artist)}`}
        className="mt-1 block truncate text-xs text-cyan-400 hover:underline sm:text-sm"
      >
        {track.artist}
      </Link>

      {/* THREE DOT MENU */}
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="absolute right-3 top-3 rounded-lg bg-black/60 p-1.5 text-gray-300 transition hover:bg-cyan-400 hover:text-black sm:right-4 sm:top-4 sm:p-2"
        aria-label="Song options"
        title="More options"
      >
        <MoreVertical size={17} />
      </button>

      {/* ADD TO PLAYLIST MENU */}
      {showMenu && (
        <div className="absolute right-2 top-12 z-30 w-48 max-w-[calc(100%-16px)] rounded-xl border border-white/10 bg-[#1F2937] p-3 shadow-2xl sm:right-3 sm:top-14 sm:w-52">

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Add to Playlist
          </p>

          {playlists.length === 0 ? (
            <p className="py-3 text-xs text-gray-400">
              Create a playlist first.
            </p>
          ) : (
            <div className="max-h-48 space-y-1 overflow-y-auto">

              {playlists.map((playlist) => (
                <button
                  key={playlist.id}
                  onClick={() =>
                    handleAddToPlaylist(playlist)
                  }
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white/10 hover:text-cyan-400"
                >
                  <Plus size={15} className="shrink-0" />

                  <span className="truncate">
                    {playlist.name}
                  </span>
                </button>
              ))}

            </div>
          )}

          <button
            onClick={() => setShowMenu(false)}
            className="mt-2 w-full rounded-lg border-t border-white/10 pt-2 text-xs text-gray-400 hover:text-white"
          >
            Close
          </button>

        </div>
      )}

      {/* CONFIRMATION MESSAGE */}
      {message && (
        <div className="absolute bottom-2 left-2 right-2 z-40 flex items-center gap-2 rounded-lg bg-emerald-500 px-2 py-2 text-[11px] font-medium text-white shadow-lg sm:px-3 sm:text-xs">
          <Check size={14} className="shrink-0" />
          {message}
        </div>
      )}

    </div>
  );
}

// COLLECTION CARD
function CollectionCard({ item }) {
  return (
    <div className="group min-w-0 rounded-xl border border-white/5 bg-[#111827] p-2.5 transition duration-300 hover:-translate-y-1 hover:bg-[#1F2937] sm:p-3">

      <div
        className={`flex aspect-square w-full items-center justify-center rounded-lg bg-gradient-to-br ${item.color}`}
      >
        <Music2
          size={36}
          className="text-white/80 sm:h-11 sm:w-11"
        />
      </div>

      <h3 className="mt-2 truncate text-sm font-semibold text-white sm:mt-3 sm:text-base">
        {item.title}
      </h3>

      <p className="mt-1 truncate text-xs text-gray-400 sm:text-sm">
        {item.description}
      </p>

    </div>
  );
}

// HOME PAGE
export default function Home() {
  const [greeting, setGreeting] = useState("Welcome back 👋");

  const [featured, setFeatured] = useState(
    featuredPlaylists[0]
  );

  // STORE DATA
  const tracks = usePlayerStore(
    (state) => state.tracks
  );

  const recentlyPlayed = usePlayerStore(
    (state) => state.recentlyPlayed
  );

  const playTrack = usePlayerStore(
    (state) => state.playTrack
  );

  const playlists = usePlayerStore(
    (state) => state.playlists
  );

  const addToPlaylist = usePlayerStore(
    (state) => state.addToPlaylist
  );

  // DYNAMIC GREETING AND FEATURED PLAYLIST
  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting("Good morning ☀️");
    } else if (hour >= 12 && hour < 17) {
      setGreeting("Good afternoon 👋");
    } else if (hour >= 17 && hour < 22) {
      setGreeting("Good evening 🌙");
    } else {
      setGreeting("Late night vibes 🌃");
    }

    const randomIndex = Math.floor(
      Math.random() * featuredPlaylists.length
    );

    setFeatured(featuredPlaylists[randomIndex]);
  }, []);

  // PERSONALISED RECOMMENDATIONS
  const artistFrequency = {};

  recentlyPlayed.forEach((track) => {
    artistFrequency[track.artist] =
      (artistFrequency[track.artist] || 0) + 1;
  });

  const recommendedTracks = tracks
    .filter(
      (track) =>
        !recentlyPlayed.some(
          (recent) => recent.id === track.id
        )
    )
    .sort(
      (a, b) =>
        (artistFrequency[b.artist] || 0) -
        (artistFrequency[a.artist] || 0)
    )
    .slice(0, 5);

  // REUSABLE SONG GRID
  const songGridClass =
    "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5";

  return (
    <div className="space-y-8 px-4 py-5 sm:space-y-10 sm:px-5 sm:py-7 lg:px-8 lg:py-8">

      {/* WELCOME SECTION */}
      <section>

        <p className="mb-2 text-[11px] font-semibold tracking-wider text-cyan-400 sm:text-sm">
          YOUR SOUNDTRACK STARTS HERE
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
          {greeting}
        </h1>

        <p className="mt-2 text-xs text-gray-400 sm:text-sm md:text-base">
          Discover something amazing to listen to today.
        </p>

      </section>

      {/* FEATURED BANNER */}
      <section
        className={`relative overflow-hidden rounded-2xl border border-cyan-400/10 bg-gradient-to-r ${featured.color} p-5 sm:p-7 md:p-10`}
      >

        <div className="relative z-10 max-w-lg">

          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium text-cyan-200 sm:text-xs">
            ✨ FEATURED PLAYLIST
          </span>

          <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-3xl md:text-5xl">
            {featured.title}
          </h2>

          <p className="mt-3 max-w-md text-xs leading-relaxed text-gray-200 sm:text-sm md:text-base">
            {featured.description}
          </p>

          <button
            onClick={() => {
              if (tracks[featured.trackIndex]) {
                playTrack(featured.trackIndex);
              }
            }}
            className="mt-5 flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:scale-105 hover:bg-cyan-300 sm:mt-6 sm:px-6 sm:py-3"
          >
            <Play size={17} fill="currentColor" />
            Play Music
          </button>

        </div>

        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl sm:-right-10 sm:-top-20 sm:h-72 sm:w-72" />

        <div className="pointer-events-none absolute -bottom-20 right-0 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl sm:right-20 sm:h-64 sm:w-64" />

      </section>

      {/* ALL SONGS */}
      <section>

        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">

          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              All Songs
            </h2>

            <p className="mt-1 text-xs text-gray-400 sm:text-sm">
              Your music collection · {tracks.length} songs
            </p>
          </div>

        </div>

        <div className={songGridClass}>

          {tracks.map((track, index) => (
            <SongCard
              key={track.id}
              track={track}
              onPlay={() => playTrack(index)}
              playlists={playlists}
              addToPlaylist={addToPlaylist}
            />
          ))}

        </div>

      </section>

      {/* RECENTLY PLAYED */}
      {recentlyPlayed.length > 0 && (
        <section>

          <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">

            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                <Clock
                  size={20}
                  className="shrink-0 text-cyan-400 sm:h-[22px] sm:w-[22px]"
                />
                Recently Played
              </h2>

              <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                Pick up where you left off.
              </p>
            </div>

            <span className="text-xs text-gray-500 sm:text-sm">
              {recentlyPlayed.length} tracks
            </span>

          </div>

          <div className={songGridClass}>

            {recentlyPlayed.map((track) => {
              const trackIndex = tracks.findIndex(
                (item) => item.id === track.id
              );

              return (
                <div
                  key={track.id}
                  className="group min-w-0 rounded-xl border border-white/5 bg-[#111827] p-2.5 transition duration-300 hover:-translate-y-1 hover:bg-[#1F2937] sm:p-3"
                >

                  <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gradient-to-br from-cyan-600 to-violet-900">

                    <img
                      src={`https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`}
                      alt={track.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />

                    <button
                      onClick={() => {
                        if (trackIndex !== -1) {
                          playTrack(trackIndex);
                        }
                      }}
                      className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-lg transition hover:scale-110 sm:bottom-3 sm:right-3 sm:h-11 sm:w-11"
                      aria-label={`Play ${track.title}`}
                    >
                      <Play size={18} fill="currentColor" />
                    </button>

                  </div>

                  <h3 className="mt-2 truncate text-sm font-semibold text-white sm:mt-3 sm:text-base">
                    {track.title}
                  </h3>

                  <p className="mt-1 truncate text-xs text-gray-400 sm:text-sm">
                    {track.artist}
                  </p>

                </div>
              );
            })}

          </div>

        </section>
      )}

      {/* PERSONALISED RECOMMENDATIONS */}
      <section>

        <div className="mb-4 sm:mb-5">

          <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
            <Sparkles
              size={20}
              className="shrink-0 text-violet-400 sm:h-[22px] sm:w-[22px]"
            />
            Made Around Your Taste
          </h2>

          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            Recommendations inspired by the artists you listen to.
          </p>

        </div>

        {recommendedTracks.length > 0 ? (

          <div className={songGridClass}>

            {recommendedTracks.map((track) => {
              const trackIndex = tracks.findIndex(
                (item) => item.id === track.id
              );

              return (
                <SongCard
                  key={track.id}
                  track={track}
                  onPlay={() => playTrack(trackIndex)}
                  playlists={playlists}
                  addToPlaylist={addToPlaylist}
                />
              );
            })}

          </div>

        ) : (

          <div className="rounded-xl border border-white/5 bg-[#111827] p-5 text-center sm:p-6">

            <Headphones
              size={30}
              className="mx-auto mb-3 text-cyan-400 sm:h-8 sm:w-8"
            />

            <p className="text-sm font-medium text-white sm:text-base">
              Your recommendations are waiting!
            </p>

            <p className="mx-auto mt-2 max-w-md text-xs text-gray-400 sm:text-sm">
              Start listening to music to discover recommendations based on your taste.
            </p>

          </div>

        )}

      </section>

      {/* MADE FOR YOU */}
      <section>

        <div className="mb-4 sm:mb-5">

          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Made For You
          </h2>

          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            Music collections for every mood.
          </p>

        </div>

        <div className={songGridClass}>

          {madeForYou.map((item) => (
            <CollectionCard
              key={item.title}
              item={item}
            />
          ))}

        </div>

      </section>

      {/* BOTTOM MESSAGE */}
      <section className="flex flex-col items-start gap-3 rounded-xl border border-white/5 bg-[#111827] p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">

        <div className="shrink-0 rounded-full bg-violet-500/15 p-3">
          <Headphones
            className="text-violet-400"
            size={24}
          />
        </div>

        <div>

          <h3 className="text-sm font-semibold text-white sm:text-base">
            Your music journey begins here.
          </h3>

          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            Discover. Listen. Repeat.
          </p>

        </div>

      </section>

    </div>
  );
}