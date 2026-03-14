"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const TOTAL = 23; // seconds

export function PlaybackBar() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<1 | 2 | 4>(4);
  const [shared, setShared] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 1) {
            setPlaying(false);
            return 0;
          }
          return p + (speed * 0.05) / TOTAL;
        });
      }, 50);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing, speed]);

  const elapsed = Math.floor(progress * TOTAL);
  const minutes = Math.floor(elapsed / 60).toString().padStart(2, "0");
  const seconds = (elapsed % 60).toString().padStart(2, "0");

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShared(true);
      setTimeout(() => setShared(false), 1500);
    });
  };

  const nextSpeed = speed === 1 ? 2 : speed === 2 ? 4 : 1;

  return (
    <div className="h-11 border-t border-[var(--border)] bg-[var(--bg-primary)] flex items-center gap-4 px-4 shrink-0">
      {/* Play/Pause */}
      <button
        onClick={() => setPlaying((p) => !p)}
        className="w-7 h-7 rounded-md flex items-center justify-center border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:border-[var(--border-focus)] transition-all"
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        )}
      </button>

      {/* Speed */}
      <button
        onClick={() => setSpeed(nextSpeed)}
        className="text-xs font-mono text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors w-8 text-center"
        aria-label={`Speed: ${speed}x`}
      >
        {speed}x
      </button>

      {/* Progress bar */}
      <div className="flex-1 flex items-center gap-3">
        <div
          className="flex-1 h-1 rounded-full bg-[var(--surface-muted)] cursor-pointer relative overflow-hidden"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setProgress((e.clientX - rect.left) / rect.width);
          }}
          role="slider"
          aria-label="Playback progress"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={cn(
              "absolute left-0 top-0 h-full rounded-full bg-[var(--fg-secondary)] transition-all",
              playing && "transition-none",
            )}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <span className="text-[10px] font-mono text-[var(--fg-muted)] w-10 text-right shrink-0">
          {minutes}:{seconds}
        </span>
      </div>

      {/* Scrubber dot */}
      <div className="w-2 h-2 rounded-full bg-[var(--fg-muted)] shrink-0" aria-hidden="true" />

      {/* Time total */}
      <span className="text-[10px] font-mono text-[var(--fg-muted)] shrink-0">
        00:{TOTAL.toString().padStart(2, "0")}
      </span>

      {/* Share */}
      <button
        onClick={handleShare}
        className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors ml-1"
        aria-label="Share"
      >
        {shared ? (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span className="text-[10px]">Copied</span>
          </>
        ) : (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span className="text-[10px]">Share</span>
          </>
        )}
      </button>
    </div>
  );
}
