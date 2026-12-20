"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  User,
  X,
  Headphones,
} from "lucide-react";

export default function Header() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  function handleSearch(e) {
    e.preventDefault();

    const query = searchQuery.trim();

    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setMobileSearchOpen(false);
    }
  }

  function clearSearch() {
    setSearchQuery("");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0B0F19]/95 backdrop-blur-xl">

      {/* MAIN HEADER */}
      <div className="flex h-[72px] items-center justify-between gap-2 px-4 sm:px-5 md:h-[82px] md:px-10">

        {/* LEFT SECTION */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-gray-400 transition hover:bg-cyan-500/10 hover:text-cyan-400 sm:h-10 sm:w-10"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            onClick={() => router.forward()}
            aria-label="Go forward"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.04] text-gray-400 transition hover:bg-cyan-500/10 hover:text-cyan-400 sm:h-10 sm:w-10"
          >
            <ChevronRight size={21} />
          </button>
        </div>

        {/* DESKTOP SEARCH */}
        <form
          onSubmit={handleSearch}
          className="mx-5 hidden w-full max-w-[430px] items-center gap-3 rounded-full border border-white/[0.06] bg-[#1F2937]/80 px-5 py-3 transition-all focus-within:border-cyan-400/50 focus-within:bg-[#1F2937] md:flex"
        >
          <button
            type="submit"
            aria-label="Search"
            className="shrink-0 text-gray-400 transition hover:text-cyan-400"
          >
            <Search size={19} />
          </button>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search songs, artists, albums..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="text-gray-500 transition hover:text-white"
            >
              <X size={17} />
            </button>
          )}
        </form>

        {/* RIGHT SECTION */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3 md:gap-5">

          {/* MOBILE SEARCH BUTTON */}
          <button
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            aria-label="Open search"
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-white/[0.05] hover:text-cyan-400 md:hidden"
          >
            {mobileSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {/* HEADPHONES */}
          <div className="hidden items-center gap-2 rounded-full border border-cyan-400/10 bg-cyan-400/[0.05] px-3 py-2 lg:flex">
            <Headphones size={16} className="text-cyan-400" />
            <span className="text-xs font-medium text-gray-300">
              Your sound space
            </span>
          </div>

          {/* NOTIFICATIONS */}
          <button
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-white/[0.05] hover:text-cyan-400 sm:h-10 sm:w-10"
          >
            <Bell size={20} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-[#0B0F19]" />
          </button>

          {/* PROFILE */}
          <button
            aria-label="User profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-lg shadow-violet-500/10 transition hover:scale-105 sm:h-10 sm:w-10"
          >
            <User size={19} />
          </button>
        </div>
      </div>

      {/* MOBILE SEARCH BAR */}
      {mobileSearchOpen && (
        <div className="border-t border-white/[0.05] px-4 py-3 md:hidden">
          <form
            onSubmit={handleSearch}
            className="flex w-full items-center gap-3 rounded-full border border-white/[0.06] bg-[#1F2937] px-4 py-3 focus-within:border-cyan-400/50"
          >
            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 text-gray-400 transition hover:text-cyan-400"
            >
              <Search size={19} />
            </button>

            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search songs, artists, albums..."
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="shrink-0 text-gray-500 transition hover:text-white"
              >
                <X size={17} />
              </button>
            )}
          </form>
        </div>
      )}
    </header>
  );
}