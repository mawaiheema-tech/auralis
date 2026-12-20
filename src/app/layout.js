import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Player from "@/components/player/Player";
import { Suspense } from "react";

export const metadata = {
  title: "Auralis | Music for Every Moment",
  description: "Discover music, explore podcasts, and create playlists with Auralis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Suspense
          fallback={
            <div className="hidden md:block fixed left-0 top-0 h-screen w-[260px] bg-[#111827]" />
          }
        >
          <Sidebar />
        </Suspense>

        <main className="min-h-screen bg-[#0B0F19] pb-32 sm:pb-28 md:ml-[260px]">
          <Header />
          {children}
        </main>

        <Player />
      </body>
    </html>
  );
}