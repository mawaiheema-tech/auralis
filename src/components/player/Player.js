"use client";

import { useEffect, useRef, useState } from "react";

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  Heart,
  Maximize2,
  X,
  ListMusic,
} from "lucide-react";

import Queue from "@/components/player/Queue";
import Visualizer from "@/components/player/Visualizer";
import Lyrics from "@/components/player/Lyrics";
import usePlayerStore from "@/store/playerStore";
import useAlbumTheme from "@/hooks/useAlbumTheme";

export default function Player() {
  const playerRef = useRef(null);
  const intervalRef = useRef(null);
  const repeatRef = useRef(false);

  const [apiLoaded, setApiLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [mobileVideoVisible, setMobileVideoVisible] = useState(false);

  const {
    tracks,
    currentTrackIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    shuffle,
    repeat,
    likedSongs,
    toggleLikedSong,
    setPlaying,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    playNext,
    playPrevious,
  } = usePlayerStore();

  const currentTrack = tracks[currentTrackIndex];

  // Keep repeat mode updated for YouTube callbacks.
  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  useAlbumTheme(currentTrack?.youtubeId);

  const liked = likedSongs.some(
    (song) => song.id === currentTrack?.id
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyboard = (e) => {
      const tag = e.target.tagName;

      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        e.target.isContentEditable
      ) {
        return;
      }

      // Play / Pause
      if (e.code === "Space") {
        e.preventDefault();

        if (ready) setPlaying(!isPlaying);
      }

      // Forward 10 seconds
      if (e.code === "ArrowRight" && !e.ctrlKey) {
        e.preventDefault();

        if (ready && playerRef.current) {
          const nextTime = Math.min(
            currentTime + 10,
            duration
          );

          playerRef.current.seekTo(nextTime, true);
          setCurrentTime(nextTime);
        }
      }

      // Backward 10 seconds
      if (e.code === "ArrowLeft" && !e.ctrlKey) {
        e.preventDefault();

        if (ready && playerRef.current) {
          const nextTime = Math.max(
            currentTime - 10,
            0
          );

          playerRef.current.seekTo(nextTime, true);
          setCurrentTime(nextTime);
        }
      }

      // Next song
      if (e.ctrlKey && e.code === "ArrowRight") {
        e.preventDefault();
        playNext();
      }

      // Previous song
      if (e.ctrlKey && e.code === "ArrowLeft") {
        e.preventDefault();
        playPrevious();
      }

      // Mute / Unmute
      if (e.key.toLowerCase() === "m") {
        if (ready && playerRef.current) {
          const muted = playerRef.current.isMuted();

          if (muted) {
            playerRef.current.unMute();
          } else {
            playerRef.current.mute();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [
    ready,
    isPlaying,
    currentTime,
    duration,
    setPlaying,
    setCurrentTime,
    playNext,
    playPrevious,
  ]);

  // Load YouTube IFrame API
  useEffect(() => {
    if (window.YT?.Player) {
      setApiLoaded(true);
      return;
    }

    const scriptExists = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    const previousCallback = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      setApiLoaded(true);
    };

    if (!scriptExists) {
      const script = document.createElement("script");

      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;

      document.body.appendChild(script);
    }

    return () => {
      window.onYouTubeIframeAPIReady =
        previousCallback || null;
    };
  }, []);

  // Create YouTube player
  useEffect(() => {
    if (!apiLoaded || !currentTrack || playerRef.current) {
      return;
    }

    playerRef.current = new window.YT.Player(
      "auralis-youtube-player",
      {
        width: "200",
        height: "200",
        videoId: String(currentTrack.youtubeId || "").trim(),

        playerVars: {
          autoplay: 0,
          controls: 1,
          playsinline: 1,
          rel: 0,
        },

        events: {
          onReady: (event) => {
            setReady(true);
            event.target.setVolume(volume);

            if (isPlaying) {
              event.target.playVideo();
            }
          },

          onStateChange: (event) => {
            const YT = window.YT;

            if (event.data === YT.PlayerState.PLAYING) {
              setPlaying(true);
              setPlayerError("");
            }

            if (event.data === YT.PlayerState.PAUSED) {
              setPlaying(false);
            }

            if (event.data === YT.PlayerState.ENDED) {
              if (repeatRef.current) {
                event.target.seekTo(0, true);
                event.target.playVideo();
              } else {
                playNext();
              }
            }
          },

          onError: (event) => {
            setPlaying(false);

            const messages = {
              2: "Invalid YouTube video ID.",
              5: "This video cannot be played in the HTML5 player.",
              100: "This video is unavailable or private.",
              101: "The video owner has disabled embedding.",
              150: "The video owner has disabled embedding.",
              153: "YouTube could not verify the embedding request.",
            };

            setPlayerError(
              messages[event.data] ||
                "Unable to play this video."
            );
          },

          onAutoplayBlocked: () => {
            setPlaying(false);

            setPlayerError(
              "Playback was blocked. Press Play to continue."
            );
          },
        },
      }
    );
  }, [apiLoaded]);

  // Change current song
  useEffect(() => {
    if (!ready || !currentTrack || !playerRef.current) {
      return;
    }

    setPlayerError("");
    setCurrentTime(0);
    setDuration(0);

    if (isPlaying) {
      playerRef.current.loadVideoById(currentTrack.youtubeId);
    } else {
      playerRef.current.cueVideoById(currentTrack.youtubeId);
    }
  }, [currentTrackIndex, ready]);

  // Play / Pause
  useEffect(() => {
    if (!ready || !playerRef.current) return;

    if (isPlaying) {
      playerRef.current.playVideo();
    } else {
      playerRef.current.pauseVideo();
    }
  }, [isPlaying, ready]);

  // Volume
  useEffect(() => {
    if (!ready || !playerRef.current) return;

    playerRef.current.setVolume(volume);
  }, [volume, ready]);

  // Responsive YouTube player sizing
  useEffect(() => {
    if (!ready || !playerRef.current) return;

    const resizePlayer = () => {
      if (!playerRef.current) return;

      if (expanded) {
        const width = Math.min(
          window.innerWidth - 24,
          1100
        );

        const height = Math.min(
          window.innerHeight * 0.42,
          480
        );

        playerRef.current.setSize(
          Math.max(width, 200),
          Math.max(height, 200)
        );
      } else {
        playerRef.current.setSize(200, 200);
      }
    };

    resizePlayer();

    window.addEventListener("resize", resizePlayer);

    return () => {
      window.removeEventListener("resize", resizePlayer);
    };
  }, [expanded, ready]);

  // Playback progress
  useEffect(() => {
    if (!ready) return;

    intervalRef.current = setInterval(() => {
      const player = playerRef.current;

      if (!player) return;

      try {
        const time = player.getCurrentTime();
        const total = player.getDuration();

        setCurrentTime(time || 0);
        setDuration(total || 0);
      } catch {
        // Player is not ready yet.
      }
    }, 500);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [ready]);

  // Seek
  const handleSeek = (e) => {
    if (!ready || !playerRef.current) return;

    const value = Number(e.target.value);

    playerRef.current.seekTo(value, true);
    setCurrentTime(value);
  };

  // Format time
  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  if (!currentTrack) return null;

  return (
    <>
      {/* Queue */}
      {showQueue && (
        <Queue onClose={() => setShowQueue(false)} />
      )}

      {/* Expanded background */}
      {expanded && (
        <div
          className="fixed inset-0 z-[40] bg-black/95 backdrop-blur-md"
          onClick={() => setExpanded(false)}
        />
      )}

      {/* YouTube video */}
      <div
        className={
          expanded
            ? "fixed left-1/2 top-[4vh] z-[70] h-[42vh] w-[calc(100vw-24px)] max-w-[1100px] -translate-x-1/2 overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl md:top-[5vh]"
            : `fixed bottom-[145px] right-2 z-[60] h-[200px] w-[200px] overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl sm:bottom-[105px] sm:right-5 ${
                mobileVideoVisible ? "block" : "hidden"
              } md:block`
        }
      >
        <div
          id="auralis-youtube-player"
          className="h-full w-full"
        />

        <button
          onClick={() => {
            setExpanded(!expanded);

            if (!expanded) {
              setMobileVideoVisible(true);
            }
          }}
          className="absolute right-2 top-2 z-20 rounded-lg bg-black/80 p-2 text-white transition hover:bg-cyan-400 hover:text-black"
          aria-label={
            expanded ? "Minimize video" : "Expand video"
          }
        >
          {expanded ? <X size={19} /> : <Maximize2 size={19} />}
        </button>
      </div>

      {/* Expanded lyrics / visualizer */}
      {expanded && (
        <div className="fixed bottom-[105px] left-1/2 z-[75] max-h-[35vh] w-[calc(100vw-24px)] max-w-[900px] -translate-x-1/2 overflow-y-auto rounded-2xl border border-white/10 bg-[#111827]/95 p-3 shadow-2xl sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-white sm:text-lg">
                {currentTrack.title}
              </h2>

              <p className="truncate text-xs text-gray-400 sm:text-sm">
                {currentTrack.artist}
              </p>
            </div>

            <button
              onClick={() => setShowLyrics(!showLyrics)}
              className="shrink-0 rounded-full border border-cyan-400/30 px-3 py-2 text-[10px] font-bold tracking-wider text-cyan-400 transition hover:bg-cyan-400 hover:text-black sm:px-4 sm:text-xs"
            >
              {showLyrics ? "VISUALIZER" : "LYRICS"}
            </button>
          </div>

          {showLyrics ? <Lyrics /> : <Visualizer />}
        </div>
      )}

      {/* Player status */}
      {(playerError || !ready) && (
        <div className="fixed bottom-[145px] left-1/2 z-[55] flex max-w-[90vw] -translate-x-1/2 flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#1F2937] px-4 py-3 text-center shadow-lg sm:bottom-[100px]">
          <p className="text-xs text-gray-300">
            {playerError || "Loading YouTube player..."}
          </p>

          {playerError && (
            <button
              onClick={() => {
                if (!playerRef.current || !ready) return;

                setPlayerError("");
                playerRef.current.loadVideoById(
                  currentTrack.youtubeId
                );
              }}
              className="rounded-lg bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-[#0B0F19] transition hover:bg-cyan-300"
            >
              Retry Playback
            </button>
          )}
        </div>
      )}

      {/* Responsive bottom player */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#111827]/95 px-3 py-2 backdrop-blur-xl sm:px-4 sm:py-3">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-2 sm:gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] md:gap-4">

          {/* Track information */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <img
              src={`https://i.ytimg.com/vi/${currentTrack.youtubeId}/hqdefault.jpg`}
              alt={currentTrack.title}
              className="h-10 w-10 shrink-0 rounded-lg object-cover sm:h-12 sm:w-12"
            />

            <div className="min-w-0 flex-1">
              <h4 className="truncate text-xs font-semibold text-white sm:text-sm">
                {currentTrack.title}
              </h4>

              <p className="truncate text-[10px] text-gray-400 sm:text-xs">
                {currentTrack.artist}
              </p>
            </div>

            {/* Like button */}
            <button
              onClick={() => toggleLikedSong(currentTrack)}
              className={
                liked
                  ? "shrink-0 text-cyan-400 transition hover:scale-110"
                  : "shrink-0 text-gray-400 transition hover:scale-110 hover:text-cyan-400"
              }
              aria-label={liked ? "Unlike song" : "Like song"}
              title={liked ? "Remove from Liked Songs" : "Add to Liked Songs"}
            >
              <Heart
                size={18}
                fill={liked ? "currentColor" : "none"}
              />
            </button>

            {/* Mobile video show / hide */}
            <button
              onClick={() =>
                setMobileVideoVisible(!mobileVideoVisible)
              }
              className={`shrink-0 text-gray-400 transition hover:text-cyan-400 md:hidden ${
                mobileVideoVisible ? "text-cyan-400" : ""
              }`}
              aria-label={
                mobileVideoVisible ? "Hide video" : "Show video"
              }
              title={
                mobileVideoVisible ? "Hide video" : "Show video"
              }
            >
              {mobileVideoVisible ? (
                <X size={19} />
              ) : (
                <Maximize2 size={19} />
              )}
            </button>

            {/* Mobile queue button */}
            <button
              onClick={() => setShowQueue(!showQueue)}
              className={`mr-1 shrink-0 text-gray-400 transition hover:text-cyan-400 md:hidden ${
                showQueue ? "text-cyan-400" : ""
              }`}
              aria-label="Open queue"
            >
              <ListMusic size={19} />
            </button>
          </div>

          {/* Playback controls */}
          <div className="flex min-w-0 flex-col items-center gap-1 sm:gap-2">
            <div className="flex items-center justify-center gap-3 sm:gap-5">

              {/* Shuffle */}
              <button
                onClick={toggleShuffle}
                className={`hidden sm:block ${
                  shuffle
                    ? "text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
                aria-label="Toggle shuffle"
              >
                <Shuffle size={18} />
              </button>

              {/* Previous */}
              <button
                onClick={playPrevious}
                className="text-gray-300 hover:text-white"
                aria-label="Previous track"
              >
                <SkipBack size={19} fill="currentColor" />
              </button>

              {/* Play / Pause */}
              <button
                onClick={() => setPlaying(!isPlaying)}
                disabled={!ready}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-950 transition hover:scale-105 disabled:opacity-50 sm:h-10 sm:w-10"
                style={{ backgroundColor: "var(--accent)" }}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause size={18} fill="currentColor" />
                ) : (
                  <Play size={18} fill="currentColor" />
                )}
              </button>

              {/* Next */}
              <button
                onClick={playNext}
                className="text-gray-300 hover:text-white"
                aria-label="Next track"
              >
                <SkipForward size={19} fill="currentColor" />
              </button>

              {/* Repeat */}
              <button
                onClick={toggleRepeat}
                className={`hidden sm:block ${
                  repeat
                    ? "text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
                aria-label="Toggle repeat"
              >
                <Repeat size={18} />
              </button>

              {/* Desktop queue */}
              <button
                onClick={() => setShowQueue(!showQueue)}
                className={`hidden md:block ${
                  showQueue
                    ? "text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
                aria-label="Open queue"
                title="Playing Queue"
              >
                <ListMusic size={19} />
              </button>
            </div>

            {/* Progress bar */}
            <div className="flex w-full max-w-md items-center gap-2">
              <span className="text-[9px] text-gray-400 sm:text-[10px]">
                {formatTime(currentTime)}
              </span>

              <input
                type="range"
                min="0"
                max={duration || 0}
                value={Math.min(currentTime, duration || 0)}
                onChange={handleSeek}
                className="h-1 min-w-0 flex-1 cursor-pointer"
                style={{ accentColor: "var(--accent)" }}
                aria-label="Seek"
              />

              <span className="text-[9px] text-gray-400 sm:text-[10px]">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume control */}
          <div className="hidden items-center justify-end gap-3 md:flex">
            <Volume2 size={19} className="text-gray-400" />

            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={volume}
              onChange={(e) =>
                setVolume(Number(e.target.value))
              }
              className="w-20 cursor-pointer accent-cyan-400"
              aria-label="Volume"
            />
          </div>
        </div>
      </footer>
    </>
  );
}