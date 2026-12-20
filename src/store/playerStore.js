import { create } from "zustand";
import { persist } from "zustand/middleware";

const demoTracks = [
  {
    id: 1,
    title: "WILDFLOWER",
    artist: "Billie Eilish",
    album: "HIT ME HARD AND SOFT",
    youtubeId: "xAWDqdpOlu8",
  },
  {
    id: 2,
    title: "Love Story",
    artist: "Taylor Swift",
    album: "Fearless",
    youtubeId: "8xg3vE8Ie_E",
  },
  {
    id: 3,
    title: "Night Changes",
    artist: "One Direction",
    album: "FOUR",
    youtubeId: "syFZfO_wfMQ",
  },
  {
    id: 4,
    title: "Lover",
    artist: "Taylor Swift",
    album: "Lover",
    youtubeId: "XuTArXPnY3M",
  },
  {
    id: 5,
    title: "Steal My Girl",
    artist: "One Direction",
    album: "FOUR",
    youtubeId: "bmK4j66Brxw",
  },
  {
    id: 6,
    title: "Stay With Me",
    artist: "Goblin OST",
    album: "Goblin Original Soundtrack",
    youtubeId: "1x0bV9EQrC4",
  },
  {
    id: 7,
    title: "Love Is Blind",
    artist: "Featuring Jungkook",
    album: "Love Is Blind Collection",
    youtubeId: "w9pbZCadswc",
  },
  {
    id: 8,
    title: "like JENNIE",
    artist: "JENNIE",
    album: "Ruby",
    youtubeId: "XD00TJ-6WSw",
  },
  {
    id: 9,
    title: "Dilhaara",
    artist: "OutStation",
    album: "Dilhaara Collection",
    youtubeId: "2w3zFFzKyjU",
  },
  {
    id: 10,
    title: "Nadaaniyan",
    artist: "Akshath",
    album: "Nadaaniyan Collection",
    youtubeId: "gPpQNzQP6gE",
  },
  {
    id: 11,
    title: "On The Floor",
    artist: "Jennifer Lopez",
    album: "Love?",
    youtubeId: "DkxbIqXaVqs",
  },
  {
    id: 12,
    title: "Tuu",
    artist: "Harrdy Sandhu",
    album: "Tuu Collection",
    youtubeId: "A4ZOi997IwU",
  },
  {
    id: 13,
    title: "Zeher",
    artist: "Praagya",
    album: "Zeher Collection",
    youtubeId: "H5rPIFJVTF4",
  },
  {
    id: 14,
    title: "DARKSIDE",
    artist: "NEONI",
    album: "DARKSIDE Collection",
    youtubeId: "-rkFKxvqCZY",
  },
  {
    id: 15,
    title: "Chal Diye Tum Kahan",
    artist: "Original Soundtrack",
    album: "Chal Diye Tum Kahan Collection",
    youtubeId: "CgBEG4_yW4o",
  },
  {
    id: 16,
    title: "Alvida Alvida",
    artist: "Dar-E-Nijaat OST",
    album: "Dar-E-Nijaat OST",
    youtubeId: "T0X22uZR81M",
  },
  {
    id: 17,
    title: "Meri Zindagi Hai Tu 2.0",
    artist: "Original Soundtrack",
    album: "Meri Zindagi Hai Tu Collection",
    youtubeId: "LkGuwc5UY6I",
  },
  {
    id: 18,
    title: "Ik Aisa Ly",
    artist: "Taqdeer",
    album: "Taqdeer OST",
    youtubeId: "m17fjXU23ZM",
  },
  {
    id: 19,
    title: "Sirf Tum",
    artist: "Darshan Raval",
    album: "Sirf Tum Collection",
    youtubeId: "_YMYy7eTio8",
  },
  {
    id: 20,
    title: "ISHQA",
    artist: "Original Soundtrack",
    album: "ISHQA Collection",
    youtubeId: "2BRVndseCe4",
  },
];

const usePlayerStore = create(
  persist(
    (set, get) => ({

      // =================================
      // MUSIC LIBRARY
      // =================================

      tracks: demoTracks,

      // =================================
      // CURRENT PLAYBACK
      // =================================

      currentTrackIndex: 0,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 70,
      shuffle: false,
      repeat: false,

      // =================================
      // QUEUE
      // =================================

      queue: demoTracks.slice(1),

      // =================================
      // PLAYLISTS
      // =================================

      playlists: [],

      // =================================
      // LIKED SONGS
      // =================================

      likedSongs: [],

      // =================================
      // RECENTLY PLAYED
      // =================================

      recentlyPlayed: [],

      // =================================
      // BASIC PLAYER ACTIONS
      // =================================

      setPlaying: (value) => set({ isPlaying: value }),

      setCurrentTime: (value) => set({ currentTime: value }),

      setDuration: (value) => set({ duration: value }),

      setVolume: (value) => set({ volume: value }),

      toggleShuffle: () =>
        set((state) => ({
          shuffle: !state.shuffle,
        })),

      toggleRepeat: () =>
        set((state) => ({
          repeat: !state.repeat,
        })),

      // =================================
      // RECENTLY PLAYED ACTION
      // =================================

      addToRecentlyPlayed: (track) => {
        if (!track) return;

        set((state) => ({
          recentlyPlayed: [
            track,
            ...state.recentlyPlayed.filter(
              (song) => song.id !== track.id
            ),
          ].slice(0, 20),
        }));
      },

      // =================================
      // PLAY A SONG FROM MAIN LIBRARY
      // =================================

      playTrack: (index) => {
        const { tracks } = get();

        if (index < 0 || index >= tracks.length) return;

        const selectedTrack = tracks[index];

        get().addToRecentlyPlayed(selectedTrack);

        set((state) => ({
          currentTrackIndex: index,
          currentTime: 0,
          duration: 0,
          isPlaying: true,

          queue: state.queue.filter(
            (track) => track.id !== selectedTrack.id
          ),
        }));
      },

      // =================================
      // PLAY NEXT SONG
      // =================================

      playNext: () => {
        const { queue, tracks, shuffle } = get();

        if (!queue.length) {
          set({ isPlaying: false });
          return;
        }

        let nextIndex = 0;

        if (shuffle && queue.length > 1) {
          nextIndex = Math.floor(
            Math.random() * queue.length
          );
        }

        const nextTrack = queue[nextIndex];

        const trackIndex = tracks.findIndex(
          (track) => track.id === nextTrack.id
        );

        if (trackIndex === -1) return;

        get().addToRecentlyPlayed(nextTrack);

        set({
          currentTrackIndex: trackIndex,
          currentTime: 0,
          duration: 0,
          isPlaying: true,

          queue: queue.filter(
            (track) => track.id !== nextTrack.id
          ),
        });
      },

      // =================================
      // PLAY PREVIOUS SONG
      // =================================

      playPrevious: () => {
        const {
          tracks,
          currentTrackIndex,
          currentTime,
        } = get();

        if (!tracks.length) return;

        if (currentTime > 3) {
          set({ currentTime: 0 });
          return;
        }

        const previousIndex =
          (currentTrackIndex - 1 + tracks.length) %
          tracks.length;

        get().addToRecentlyPlayed(
          tracks[previousIndex]
        );

        set({
          currentTrackIndex: previousIndex,
          currentTime: 0,
          duration: 0,
          isPlaying: true,
        });
      },

      // =================================
      // QUEUE ACTIONS
      // =================================

      addToQueue: (track) => {
        set((state) => {
          const exists = state.queue.some(
            (item) => item.id === track.id
          );

          const isCurrent =
            state.tracks[state.currentTrackIndex]?.id ===
            track.id;

          if (exists || isCurrent) return state;

          return {
            queue: [...state.queue, track],
          };
        });
      },

      removeFromQueue: (trackId) => {
        set((state) => ({
          queue: state.queue.filter(
            (track) => track.id !== trackId
          ),
        }));
      },

      reorderQueue: (newQueue) =>
        set({ queue: newQueue }),

      playQueueTrack: (index) => {
        const { queue, tracks } = get();

        if (index < 0 || index >= queue.length) return;

        const selectedTrack = queue[index];

        const trackIndex = tracks.findIndex(
          (track) => track.id === selectedTrack.id
        );

        if (trackIndex === -1) return;

        get().addToRecentlyPlayed(selectedTrack);

        set({
          currentTrackIndex: trackIndex,
          currentTime: 0,
          duration: 0,
          isPlaying: true,
          queue: queue.slice(index + 1),
        });
      },

      clearQueue: () => set({ queue: [] }),

      // =================================
      // LIKED SONGS
      // =================================

      toggleLikedSong: (track) => {
        if (!track) return;

        set((state) => {
          const alreadyLiked = state.likedSongs.some(
            (song) => song.id === track.id
          );

          return {
            likedSongs: alreadyLiked
              ? state.likedSongs.filter(
                  (song) => song.id !== track.id
                )
              : [...state.likedSongs, track],
          };
        });
      },

      // =================================
      // PLAYLIST MANAGEMENT
      // =================================

      createPlaylist: (name) => {
        const trimmedName = name.trim();

        if (!trimmedName) return;

        const newPlaylist = {
          id: crypto.randomUUID(),
          name: trimmedName,
          tracks: [],
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          playlists: [
            ...state.playlists,
            newPlaylist,
          ],
        }));
      },

      deletePlaylist: (playlistId) => {
        set((state) => ({
          playlists: state.playlists.filter(
            (playlist) => playlist.id !== playlistId
          ),
        }));
      },

      renamePlaylist: (playlistId, newName) => {
        const trimmedName = newName.trim();

        if (!trimmedName) return;

        set((state) => ({
          playlists: state.playlists.map(
            (playlist) =>
              playlist.id === playlistId
                ? {
                    ...playlist,
                    name: trimmedName,
                  }
                : playlist
          ),
        }));
      },

      addToPlaylist: (playlistId, track) => {
        set((state) => ({
          playlists: state.playlists.map(
            (playlist) => {
              if (playlist.id !== playlistId) {
                return playlist;
              }

              const alreadyExists =
                playlist.tracks.some(
                  (item) => item.id === track.id
                );

              if (alreadyExists) return playlist;

              return {
                ...playlist,
                tracks: [
                  ...playlist.tracks,
                  track,
                ],
              };
            }
          ),
        }));
      },

      removeFromPlaylist: (playlistId, trackId) => {
        set((state) => ({
          playlists: state.playlists.map(
            (playlist) =>
              playlist.id === playlistId
                ? {
                    ...playlist,
                    tracks: playlist.tracks.filter(
                      (track) => track.id !== trackId
                    ),
                  }
                : playlist
          ),
        }));
      },

    }),

    // =================================
    // PERSISTENCE
   // =================================

    {
      name: "auralis-playlists",
      version: 1,

      partialize: (state) => ({
        // Playback
        currentTrackIndex: state.currentTrackIndex,
        volume: state.volume,
        shuffle: state.shuffle,
        repeat: state.repeat,

        // Queue
        queue: state.queue,

        // User library
        playlists: state.playlists,
        likedSongs: state.likedSongs,
        recentlyPlayed: state.recentlyPlayed,
      }),
    }
  )
);

export default usePlayerStore;