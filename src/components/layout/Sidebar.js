"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  Search,
  Library,
  Plus,
  Heart,
  Music2,
  Headphones,
  Settings,
  X,
  Sparkles,
  Menu,
} from "lucide-react";

import usePlayerStore from "@/store/playerStore";
import CreatePlaylist from "@/components/playlist/CreatePlaylist";

export default function Sidebar() {
  const pathname = usePathname();

  const playlists = usePlayerStore((state) => state.playlists);

  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleCreatePlaylist = () => {
      setShowCreatePlaylist(true);
      setMobileOpen(false);
    };

    window.addEventListener("auralis:create-playlist", handleCreatePlaylist);

    return () => {
      window.removeEventListener(
        "auralis:create-playlist",
        handleCreatePlaylist
      );
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Search", href: "/search", icon: Search },
    { name: "Your Library", href: "/library", icon: Library },
  ];

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <>
      <Link href="/" className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600">
          <Headphones size={24} className="text-white" />
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-white">Auralis</h1>
          <p className="text-[10px] tracking-[2px] text-gray-500">
            MUSIC FOR EVERY MOMENT
          </p>
        </div>
      </Link>

      <div className="mb-8">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
          Menu
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>

                {active && (
                  <span
                    className="ml-auto h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mb-5">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
          Your Collection
        </p>

        <nav className="space-y-2">
          <Link
            href="/library?tab=liked"
            className="flex items-center gap-4 rounded-xl px-4 py-3 text-sm text-gray-400 hover:text-cyan-400"
          >
            <Heart size={19} />
            <span>Liked Songs</span>
          </Link>

          <Link
            href="/search?type=podcasts"
            className="flex items-center gap-4 rounded-xl px-4 py-3 text-sm text-gray-400 hover:text-cyan-400"
          >
            <Headphones size={19} />
            <span>Podcasts</span>
          </Link>
        </nav>
      </div>

      <div className="mb-6 shrink-0 space-y-2">
        <div className="flex items-center justify-between px-3 pb-2">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
            My Playlists
          </p>

          <button
            onClick={() => setShowCreatePlaylist(true)}
            className="rounded-lg p-1.5 text-gray-400 hover:text-cyan-400"
            title="Create Playlist"
          >
            <Plus size={18} />
          </button>
        </div>

        {playlists.length === 0 ? (
          <p className="px-4 py-3 text-xs text-gray-500">
            No playlists yet
          </p>
        ) : (
          playlists.map((playlist) => (
            <Link
              key={playlist.id}
              href={`/playlist/${playlist.id}`}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 hover:text-cyan-400"
            >
              <Music2 size={18} className="shrink-0 text-violet-400" />
              <span className="truncate">{playlist.name}</span>
            </Link>
          ))
        )}
      </div>

      <div className="mt-auto mb-5 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 to-cyan-500/10 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={17} className="text-violet-400" />
          <span className="text-sm font-semibold text-white">
            Auralis Premium
          </span>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-gray-400">
          Experience your music without limits. Discover more and enjoy
          every moment.
        </p>

        <button className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-2.5 text-xs font-bold text-white">
          Explore Premium
        </button>
      </div>

      <Link
        href="/settings"
        className="flex items-center gap-4 rounded-xl px-4 py-3 text-sm text-gray-400 hover:text-white"
      >
        <Settings size={19} />
        <span>Settings</span>
      </Link>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[260px] flex-col overflow-y-auto border-r border-white/[0.06] bg-[#111827] px-5 pb-40 pt-7 md:flex">
        {sidebarContent}
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-[60] flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111827] text-white shadow-lg md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Sidebar Background */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed left-0 top-0 z-[90] flex h-screen w-[280px] flex-col overflow-y-auto border-r border-white/10 bg-[#111827] px-5 pb-10 pt-7 shadow-2xl transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-5 flex justify-end">
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-gray-400 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        {sidebarContent}
      </aside>

      {/* Create Playlist Modal */}
      {showCreatePlaylist && (
        <CreatePlaylist onClose={() => setShowCreatePlaylist(false)} />
      )}
    </>
  );
}