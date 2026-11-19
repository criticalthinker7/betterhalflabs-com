import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import overviewAudio from "@/assets/greenscene-overview.mp3.asset.json";

/**
 * Exact words in the recorded narration (ElevenLabs, voice "Matilda").
 * The recording says the product name aloud, so re-record it if the name changes.
 */
const TRANSCRIPT = [
  "GreenScene, in development by BetterHalf Labs. Practical sustainability planning for Canadian productions.",
  "We are developing GreenScene to help film, television and content-production teams plan around their actual locations. The platform is designed to bring together useful local resources, departmental actions and production records, from preparation through wrap.",
  "Every location brings different decisions. A production team may need to find reusable materials, confirm power options, plan meals, make use of daylight, and arrange appropriate recovery after wrap.",
  "The intended workflow has four steps. Add your production details. Explore relevant options. Assign and record decisions. And prepare a report for review.",
  "Features and local coverage will be introduced in phases, beginning with a focused pilot in London, Ontario.",
  "If you work in Canadian production, or provide relevant local resources, we would like to hear from you. Register your interest on this page.",
] as const;

const RECORDED_SECONDS = 66;

function formatTime(seconds: number) {
  const safe = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
  return `${Math.floor(safe / 60)}:${String(Math.floor(safe % 60)).padStart(2, "0")}`;
}

export function AudioOverview() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(RECORDED_SECONDS);
  const [failed, setFailed] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        setFailed(false);
        await audio.play();
      } catch {
        setFailed(true);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <div className="mt-6 rounded-md border border-border bg-background/60 p-4">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the audio overview" : "Play the audio overview"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden />
          ) : (
            <Play className="ml-0.5 h-4 w-4" aria-hidden />
          )}
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">Listen to a one-minute overview</p>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.5}
              value={Math.min(current, duration)}
              onChange={(event) => {
                const audio = audioRef.current;
                const next = Number(event.target.value);
                if (audio) audio.currentTime = next;
                setCurrent(next);
              }}
              aria-label="Audio position"
              aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
              className="h-1 w-full cursor-pointer accent-primary"
            />
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
              {formatTime(current)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={overviewAudio.url}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setCurrent(0);
        }}
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;
          if (Number.isFinite(value) && value > 0) setDuration(value);
        }}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />

      {failed && (
        <p role="alert" className="mt-3 text-xs text-destructive">
          The audio couldn’t play. Please try again, or read the transcript below.
        </p>
      )}

      <details className="group mt-3">
        <summary className="cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
          Read the transcript
        </summary>
        <div className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
          {TRANSCRIPT.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
      <p className="mt-2 text-[11px] text-muted-foreground/80">AI-generated voice narration.</p>
    </div>
  );
}
