"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Dna, FileText, Volume2, VolumeX } from "lucide-react";
import { gebChronicle } from "@/data/gebJourney";
import { bioAudio } from "@/components/BioAudioEngine";

export const CHAPTERS = [
  { id: "origin", code: "00", label: "Overview" },
  { id: "theory", code: "01", label: "Theory" },
  { id: "labs", code: "02", label: "Labs" },
  { id: "lab-work", code: "03", label: "Lab Work" },
  { id: "cv", code: "04", label: "CV" },
  { id: "contact", code: "05", label: "Connect" },
] as const;

export function BioHud({
  audioOn,
  onToggleAudio,
}: {
  audioOn: boolean;
  onToggleAudio: () => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const found = CHAPTERS.findIndex((c) => c.id === visible[0].target.id);
          if (found !== -1) setActiveIdx(found);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.3, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentChapter = CHAPTERS[activeIdx] ?? CHAPTERS[0];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-emerald-900/10 bg-white/88 shadow-[0_8px_30px_-18px_rgba(6,78,59,0.18)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#origin"
            onClick={() => bioAudio.playTick(540)}
            data-cursor="TOP"
            className="group flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-sm transition-transform duration-300 group-hover:rotate-45 group-hover:bg-emerald-700 group-hover:text-white">
              <Dna className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold tracking-tight text-emerald-950">
                {gebChronicle.profile.siteTitle}
              </div>
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-emerald-700">
                {gebChronicle.profile.name} · DIU GEB
              </div>
            </div>
          </a>

          {/* Clean Center Quick Nav */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 rounded-full border border-emerald-200/90 bg-white/85 px-2 py-1 shadow-sm backdrop-blur-md md:flex"
          >
            {CHAPTERS.slice(1, 5).map((ch, i) => {
              const isActive = activeIdx === i + 1;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={() => bioAudio.playTick(560 + i * 50)}
                  className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-800 text-white"
                      : "text-emerald-900/75 hover:bg-emerald-50 hover:text-emerald-950"
                  }`}
                >
                  {ch.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleAudio}
              data-cursor="AUDIO"
              aria-label={audioOn ? "Mute ambient sound" : "Enable ambient sound"}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                audioOn
                  ? "border-emerald-600 bg-emerald-700 text-white shadow-sm"
                  : "border-emerald-200 bg-white/85 text-emerald-900/75 hover:border-emerald-400 hover:text-emerald-950"
              }`}
            >
              {audioOn ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-emerald-200" />
                  <span className="hidden sm:inline">Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-emerald-700" />
                  <span className="hidden sm:inline">Sound Off</span>
                </>
              )}
            </button>

            <Link
              href="/resume"
              data-cursor="PRINT CV"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800 bg-emerald-900 px-3.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-sm transition-all hover:bg-emerald-800"
            >
              <FileText className="h-3.5 w-3.5 text-emerald-200" />
              Print CV
            </Link>
          </div>
        </div>
      </header>

      {/* Right Vertical Green Scroll Rail */}
      <aside
        aria-label="Chapter Navigation"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
      >
        <div className="font-mono text-[10px] font-semibold text-emerald-800">
          {currentChapter.code} / 05
        </div>
        <nav className="flex flex-col items-end gap-2">
          {CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIdx;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={() => bioAudio.playTick(500 + idx * 55)}
                data-cursor="JUMP"
                className="group flex items-center gap-2.5 py-0.5"
              >
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest transition-all ${
                    isActive
                      ? "translate-x-0 bg-emerald-900 text-white opacity-100 shadow-sm"
                      : "translate-x-2 text-emerald-800/65 opacity-0 group-hover:translate-x-0 group-hover:text-emerald-950 group-hover:opacity-100"
                  }`}
                >
                  {chapter.label}
                </span>
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive
                      ? "font-bold text-emerald-900"
                      : "text-emerald-800/45 group-hover:text-emerald-800"
                  }`}
                >
                  {chapter.code}
                </span>
                <span
                  className={`h-[2px] rounded-full transition-all ${
                    isActive
                      ? "w-5 bg-emerald-600"
                      : "w-2 bg-emerald-900/20 group-hover:w-3.5 group-hover:bg-emerald-600/60"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="relative mr-1.5 h-24 w-[3px] overflow-hidden rounded-full bg-emerald-900/12">
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="h-full w-full bg-gradient-to-b from-emerald-800 via-emerald-500 to-green-400"
          />
        </div>
      </aside>
    </>
  );
}
