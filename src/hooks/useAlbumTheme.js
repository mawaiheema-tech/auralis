"use client";

import { useEffect } from "react";

export default function useAlbumTheme(youtubeId) {
  useEffect(() => {
    if (!youtubeId) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = 50;
        canvas.height = 50;

        ctx.drawImage(img, 0, 0, 50, 50);

        const pixels = ctx.getImageData(
          0, 0, 50, 50
        ).data;

        let r = 0;
        let g = 0;
        let b = 0;
        let count = 0;

        for (let i = 0; i < pixels.length; i += 16) {
          const red = pixels[i];
          const green = pixels[i + 1];
          const blue = pixels[i + 2];

          if (red + green + blue > 100) {
            r += red;
            g += green;
            b += blue;
            count++;
          }
        }

        if (!count) return;

        r = Math.round(r / count);
        g = Math.round(g / count);
        b = Math.round(b / count);

        const accent = `rgb(${r}, ${g}, ${b})`;

        document.documentElement.style.setProperty(
          "--accent",
          accent
        );

        document.documentElement.style.setProperty(
          "--album-glow",
          `rgba(${r}, ${g}, ${b}, 0.18)`
        );
      } catch {
        console.log("Album theme extraction unavailable.");
      }
    };

    img.onerror = () => {
      console.log("Could not load album artwork.");
    };
  }, [youtubeId]);
}