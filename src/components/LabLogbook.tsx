"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Beaker,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Lightbulb,
  Microscope,
  X,
} from "lucide-react";
import { gebJourney, type LabExperiment } from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";
import { bioAudio } from "@/components/BioAudioEngine";

const categories = ["All", "Genetics", "Molecular Biology", "Microbiology", "Biochemistry"] as const;

export function LabLogbook() {
  const [selectedCat, setSelectedCat] = useState<(typeof categories)[number]>("All");
  const [activeExp, setActiveExp] = useState<LabExperiment | null>(null);

  const filtered =
    selectedCat === "All"
      ? gebJourney.experiments
      : gebJourney.experiments.filter((exp) => exp.category === selectedCat);

  useEffect(() => {
    if (!activeExp) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveExp(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeExp]);

  return (
    <section id="logbook" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              03 / Wet-Lab Experiment Logbook
            </p>
            <KineticHeading
              text="Protocols executed, results verified & bench lessons."
              className="mt-3 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-emerald-950/75 sm:text-base">
              A digital lab notebook archiving my hands-on practicals across DIU GEB semesters.
              Click any entry to inspect reagents, step-by-step protocols, and observed data.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-1.5 rounded-full border border-emerald-900/12 bg-white/85 p-1 shadow-sm backdrop-blur-md">
            {categories.map((cat) => {
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCat(cat);
                    bioAudio.playTick(630);
                  }}
                  data-cursor="FILTER"
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? "bg-emerald-800 font-semibold text-white shadow-sm"
                      : "text-emerald-900/75 hover:text-emerald-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => {
                setActiveExp(exp);
                bioAudio.playTick(720);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveExp(exp);
                }
              }}
              tabIndex={0}
              role="button"
              data-cursor="READ LOG"
              aria-label={`Open lab sheet for ${exp.title}`}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-emerald-900/12 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(6,95,70,0.16)] backdrop-blur-xl transition-all hover:border-emerald-500/50 hover:shadow-[0_24px_60px_-20px_rgba(6,95,70,0.24)] focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-bold text-emerald-900">
                      {exp.code}
                    </span>
                    <span className="text-emerald-900/60">Sem 0{exp.semester}</span>
                    <span className="text-emerald-900/30">·</span>
                    <span className="font-medium text-emerald-700">{exp.category}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                    Open Sheet
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-emerald-950">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-950/75">{exp.objective}</p>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-emerald-900/10 bg-emerald-50/65 p-3">
                  {exp.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-sm font-bold text-emerald-900">{m.value}</div>
                      <div className="text-[10px] text-emerald-900/55">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-emerald-900/10 pt-4">
                <div className="flex items-start gap-2 text-xs text-emerald-950/80">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{exp.keyTakeaway}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Portal Modal: Crisp White & Green Digital Lab Notebook Sheet */}
      {activeExp &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-emerald-950/55 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setActiveExp(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveExp(null)}
                aria-label="Close experiment log"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-900 transition-colors hover:bg-emerald-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-900">
                  {activeExp.code}
                </span>
                <span className="text-emerald-900/60">{activeExp.date}</span>
              </div>

              <h3
                id="exp-modal-title"
                className="mt-3 font-display text-2xl font-bold text-emerald-950 sm:text-3xl"
              >
                {activeExp.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-emerald-950/75">
                {activeExp.objective}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {activeExp.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5"
                  >
                    <div className="font-mono text-base font-bold text-emerald-900">{m.value}</div>
                    <div className="text-xs text-emerald-900/60">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-900/10 bg-[#f8fcfa] p-4">
                  <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    <Beaker className="h-3.5 w-3.5 text-emerald-600" />
                    Reagents &amp; Media
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeExp.reagents.map((r) => (
                      <span
                        key={r}
                        className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 font-mono text-[11px] text-emerald-900"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-900/10 bg-[#f8fcfa] p-4">
                  <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    <Microscope className="h-3.5 w-3.5 text-emerald-600" />
                    Sample &amp; Instruments
                  </h4>
                  <p className="mt-2 text-xs text-emerald-950/80">
                    <strong className="text-emerald-950">Sample:</strong> {activeExp.sample}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeExp.equipmentUsed.map((eq) => (
                      <span
                        key={eq}
                        className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-900"
                      >
                        {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <ClipboardList className="h-3.5 w-3.5 text-emerald-600" />
                  Execution Protocol
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {activeExp.protocolSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-emerald-950/85">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-100 font-mono text-[10px] font-bold text-emerald-800">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  Observed Result &amp; Bench Takeaway
                </h4>
                <p className="mt-2 text-sm font-medium text-emerald-950">
                  {activeExp.observedResult}
                </p>
                <p className="mt-2 text-xs text-emerald-900/80">
                  <FlaskConical className="mr-1 inline h-3.5 w-3.5 text-emerald-700" />
                  {activeExp.keyTakeaway}
                </p>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </section>
  );
}
