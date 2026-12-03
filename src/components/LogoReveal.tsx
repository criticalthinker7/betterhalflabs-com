import { useEffect, useRef, useState } from "react";
import videoAsset from "@/assets/betterhalf-labs-reveal.mp4.asset.json";
import posterAsset from "@/assets/betterhalf-labs-reveal-poster.jpg.asset.json";

export function LogoReveal() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showStill, setShowStill] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (preference.matches) {
        video.pause();
        setShowStill(true);
      } else {
        setShowStill(false);
        void video.play().catch(() => setShowStill(true));
      }
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative mx-auto aspect-video w-full max-w-xl mix-blend-screen" role="img" aria-label="BetterHalf Labs">
      <video
        ref={videoRef}
        src={videoAsset.url}
        poster={posterAsset.url}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onError={() => setShowStill(true)}
        className="h-full w-full object-contain"
      />
      {showStill && (
        <img src={posterAsset.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-contain" />
      )}
    </div>
  );
}