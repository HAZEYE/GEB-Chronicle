"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dna, Volume2, VolumeX } from "lucide-react";
import { bioAudio } from "@/components/BioAudioEngine";

const SEQUENCE_STREAM = "5'-ATGGCTGGATTCCGGAACTGCATGCTAGCGTTACGTACGAATGGCCGTAA-3'";

export function SequencerPreloader({
  onAudioChange,
}: {
  onAudioChange: (enabled: boolean) => void;
}) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("geb_entered") === "1") {
      setDismissed(true);
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleEnter = (withSound: boolean) => {
    if (withSound) {
      bioAudio.start();
      bioAudio.playTick(760);
      onAudioChange(true);
    } else {
      bioAudio.stop();
      onAudioChange(false);
    }
    try {
      sessionStorage.setItem("geb_entered", "1");
    } catch {
      // Ignore storage errors
    }
    setDismissed(true);
  };

  const visibleBases = Math.max(6, Math.floor((progress / 100) * SEQUENCE_STREAM.length));

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(14px)", scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#f8fcfa] px-6 text-center"
        >
          <div className="bio-grid pointer-events-none absolute inset-0 opacity-70" />
          <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-emerald-300/25 blur-[120px]" />

          <div className="relative flex max-w-md flex-col items-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-white text-emerald-700 shadow-[0_12px_36px_-10px_rgba(5,150,105,0.3)]"
            >
              <Dna className="h-7 w-7" />
            </motion.div>

            <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-700">
              DIU · Dept. of Genetic Engineering &amp; Biotechnology
            </p>

            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-emerald-950 sm:text-3xl">
              {ready ? "Sequencing Complete" : "Sequencing Lab Chronicle"}
            </h2>

            <div className="mt-4 w-full overflow-hidden rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 font-mono text-[11px] tracking-wider text-emerald-800 shadow-sm">
              {SEQUENCE_STREAM.slice(0, visibleBases)}
              <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-emerald-500 align-middle" />
            </div>

            <div className="mt-5 w-full">
              <div className="flex items-center justify-between font-mono text-xs text-emerald-800/70">
                <span>CALIBRATING 3D HELIX</span>
                <span className="font-semibold text-emerald-700">
                  {String(progress).padStart(3, "0")}
                </span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-emerald-100">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-700 via-emerald-500 to-green-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <motion.div
              initial={false}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
              transition={{ duration: 0.45 }}
              className={`mt-8 flex flex-col items-center gap-3 ${
                ready ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-800/60">
                Best experienced with subtle ambient lab synth
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnter(true)}
                  data-cursor="ENTER"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_12px_28px_-8px_rgba(6,95,70,0.5)] transition-all hover:scale-105 hover:bg-emerald-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Enter Lab with Sound
                </button>
                <button
                  type="button"
                  onClick={() => handleEnter(false)}
                  data-cursor="MUTE"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-emerald-900 transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  Enter Muted
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
