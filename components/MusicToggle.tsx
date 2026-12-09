"use client";

import { useEffect, useRef, useState } from "react";

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const ensureAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio("/audio/bg-radhe.mp3");
      audio.loop = true;
      audio.volume = 0.7;
      audio.onplay = () => setPlaying(true);
      audio.onpause = () => setPlaying(false);
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  useEffect(() => {
    const startBgMusic = () => {
      const audio = ensureAudio();
      audio.play().catch(() => {});
    };

    const stopBgMusic = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setPlaying(false);
    };

    window.addEventListener("invitation-opened", startBgMusic);
    window.addEventListener("darshan-audio-start", stopBgMusic);

    return () => {
      window.removeEventListener("invitation-opened", startBgMusic);
      window.removeEventListener("darshan-audio-start", stopBgMusic);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggle = () => {
    const audio = ensureAudio();
    if (!playing) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "संगीत बंद करें" : "भक्ति संगीत चालू करें"}
      className="fixed bottom-[calc(12px+env(safe-area-inset-bottom,0px))] left-3 z-40 flex items-center gap-1.5 rounded-full border border-[#c9a24a]/70 bg-[#3d0b11]/90 px-3 py-1.5 text-xs text-[#f1d98a] shadow-lg backdrop-blur-sm transition active:scale-95"
    >
      <span aria-hidden="true">{playing ? "🔊" : "🔇"}</span>
      <span>{playing ? "संगीत" : "म्यूट"}</span>
    </button>
  );
}
