"use client";

import { useState } from "react";
import { X, Plus, Music2 } from "lucide-react";
import usePlayerStore from "@/store/playerStore";

export default function CreatePlaylist({ onClose }) {
  const [name, setName] = useState("");

  const createPlaylist = usePlayerStore(
    (state) => state.createPlaylist
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const playlistName = name.trim();

    if (!playlistName) return;

    console.log("Creating playlist:", playlistName);

    // Create playlist in Zustand
    createPlaylist(playlistName);

    // Check updated store
    console.log(
      "Updated Zustand playlists:",
      usePlayerStore.getState().playlists
    );

    setName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">

      <div className="w-full max-w-md rounded-2xl border border-gray-700 bg-[#1F2937] p-6 shadow-2xl">

        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold text-white">
              Create Playlist
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Give your playlist a name.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:bg-gray-700 hover:text-white"
            aria-label="Close"
          >
            <X size={20} />
          </button>

        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          <div className="mb-5 flex items-center gap-3 rounded-xl border border-gray-600 bg-[#111827] px-4 py-3">

            <Music2
              className="text-cyan-400"
              size={22}
            />

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My favourite songs"
              maxLength={40}
              autoFocus
              className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
            />

          </div>

          {/* CREATE BUTTON */}
          <button
            type="submit"
            disabled={!name.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold text-[#0B0F19] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={19} />
            Create Playlist
          </button>

        </form>

      </div>

    </div>
  );
}
