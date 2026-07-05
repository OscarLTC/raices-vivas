"use client";

import { useEffect, useState } from "react";

// Fundido (crossfade) entre las fotos ya registradas. Si no hay fotos, muestra
// el patrón decorativo como respaldo. Marco (borde, rotación, sombra) fijo.
export function HeroSlideshow({
  images,
  fallback,
  fallbackColor = "#22386b",
}: {
  images: string[];
  fallback: string; // url() del patrón de respaldo
  fallbackColor?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(
      () => setI((n) => (n + 1) % images.length),
      4200,
    );
    return () => clearInterval(id);
  }, [images.length]);

  const frame: React.CSSProperties = {
    position: "relative",
    aspectRatio: "4/5",
    borderRadius: 14,
    overflow: "hidden",
    boxShadow: "0 24px 50px -16px rgba(42,26,18,0.4)",
    border: "6px solid #fff",
    transform: "rotate(-2.2deg)",
    backgroundColor: fallbackColor,
  };

  if (images.length === 0) {
    return (
      <div
        aria-hidden
        style={{ ...frame, backgroundImage: fallback, backgroundSize: "64px 64px" }}
      />
    );
  }

  return (
    <div aria-hidden style={frame}>
      {images.map((src, idx) => (
        <div
          key={`${idx}-${src}`}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("${src}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: idx === i ? 1 : 0,
            transition: "opacity 1.1s ease",
          }}
        />
      ))}
    </div>
  );
}
