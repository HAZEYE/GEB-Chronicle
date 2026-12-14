"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Lightbulb,
  ListChecks,
  Microscope,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  gebChronicle,
  type LabWorkLog,
  type LearnedEquipment,
} from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";
import { EquipmentSchematic } from "@/components/EquipmentSchematic";
import { EquipmentSimulator } from "@/components/EquipmentSimulator";
import { bioAudio } from "@/components/BioAudioEngine";

type LabTab = "experience" | "equipment";

export function LabExperienceSection() {
  const [activeTab, setActiveTab] = useState<LabTab>("experience");
  const [selectedLog, setSelectedLog] = useState<LabWorkLog | null>(null);
  const [selectedEq, setSelectedEq] = useState<LearnedEquipment | null>(null);

  useEffect(() => {
    if (!selectedLog && !selectedEq) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLog(null);
        setSelectedEq(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedLog, selectedEq]);

  return (
    <section id="lab-work" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              03 / Lab Work, Experience &amp; Equipment
            </p>
            <KineticHeading
              text="What I actually do & learn at the bench."
              className="mt-2 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-emerald-950/70 sm:text-base">
              Documented strictly from completed and active Trimester 01 practicals — nothing
              unlearned or speculative. Switch between my hands-on lab logs and interactive
              equipment notes.
            </p>
          </div>

          {/* Clean 2-tab spring pill switcher */}
          <div className="flex w-fit gap-1.5 rounded-full border border-emerald-900/12 bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
            {(
              [
                {
                  id: "experience",
                  label: `Lab Work & Experience (${gebChronicle.labWorkLogs.length})`,
                },
                {
                  id: "equipment",
                  label: `Equipment Learned (${gebChronicle.equipmentLearned.length})`,
                },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    bioAudio.playTick(640);
                  }}
                  data-cursor="SWITCH"
                  className="relative whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors"
                >
                  {active && (
                    <motion.span
                      layoutId="labWorkActiveTab"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-emerald-800 shadow-sm"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      active ? "text-white" : "text-emerald-900/75 hover:text-emerald-950"
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "experience" ? (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-10 grid gap-6 md:grid-cols-3"
            >
              {gebChronicle.labWorkLogs.map((log) => (
                <article
                  key={log.id}
                  onClick={() => {
                    setSelectedLog(log);
                    bioAudio.playTick(700);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedLog(log);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  data-cursor="READ LOG"
                  className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-emerald-900/12 bg-white/92 p-6 shadow-[0_16px_44px_-22px_rgba(6,95,70,0.16)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-bold text-emerald-900">
                        {log.code}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-emerald-950">
                      {log.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-emerald-700">
                      {log.courseName} · {log.date}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-emerald-950/75">
                      {log.objective}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-emerald-900/10 pt-4">
                    <div className="flex items-start gap-2 text-xs text-emerald-950/80">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{log.takeaway}</span>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="equipment"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-10 grid gap-6 md:grid-cols-2"
            >
              {gebChronicle.equipmentLearned.map((eq) => (
                <article
                  key={eq.id}
                  onClick={() => {
                    setSelectedEq(eq);
                    bioAudio.playTick(740);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedEq(eq);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  data-cursor="SIMULATE"
                  className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-emerald-900/12 bg-white/92 p-5 shadow-[0_18px_48px_-22px_rgba(6,95,70,0.16)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
                >
                  <div>
                    <EquipmentSchematic kind={eq.simulator} accent="emerald" />

                    <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                        Trimester 0{eq.semester}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                        Open Simulator &amp; Notes
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-emerald-950">
                      {eq.name}
                    </h3>
                    <p className="font-mono text-[11px] text-emerald-900/55">{eq.model}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-emerald-950/75">
                      {eq.purpose}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-emerald-900/10 pt-4">
                    {eq.specs.map((spec) => (
                      <div key={spec.label} className="rounded-lg bg-emerald-50/70 p-2.5">
                        <div className="font-mono text-xs font-bold text-emerald-950">
                          {spec.value}
                        </div>
                        <div className="text-[10px] text-emerald-900/55">{spec.label}</div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Portal Modal: Lab Work Sheet */}
      {selectedLog &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-emerald-950/55 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedLog(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-log-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close lab log"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-900">
                  {selectedLog.code}
                </span>
                <span className="text-emerald-900/60">{selectedLog.date}</span>
              </div>

              <h3
                id="lab-log-title"
                className="mt-3 font-display text-2xl font-bold text-emerald-950"
              >
                {selectedLog.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-emerald-700">{selectedLog.courseName}</p>
              <p className="mt-3 text-sm leading-relaxed text-emerald-950/80">
                {selectedLog.objective}
              </p>

              <div className="mt-5 rounded-2xl border border-emerald-900/10 bg-[#f6fbf8] p-4">
                <div className="text-xs text-emerald-950/85">
                  <strong className="text-emerald-950">Sample / Subject:</strong>{" "}
                  {selectedLog.sample}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selectedLog.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 font-mono text-[11px] text-emerald-900"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <ClipboardList className="h-3.5 w-3.5 text-emerald-600" />
                  What I Did
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {selectedLog.steps.map((step, i) => (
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
                  Outcome &amp; Takeaway
                </h4>
                <p className="mt-2 text-sm font-medium text-emerald-950">{selectedLog.outcome}</p>
                <p className="mt-1.5 text-xs text-emerald-900/80">{selectedLog.takeaway}</p>
              </div>
            </motion.div>
          </div>,
          document.body
        )}

      {/* Portal Modal: Equipment Simulator & Notes */}
      {selectedEq &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-emerald-950/55 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedEq(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="eq-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedEq(null)}
                aria-label="Close equipment console"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
                <Wrench className="h-3 w-3" />
                Trimester 0{selectedEq.semester} Instrument
              </span>

              <h3
                id="eq-modal-title"
                className="mt-3 font-display text-2xl font-bold text-emerald-950"
              >
                {selectedEq.name}
              </h3>
              <p className="font-mono text-xs text-emerald-900/60">{selectedEq.model}</p>

              <div className="mt-5">
                <EquipmentSimulator kind={selectedEq.simulator} />
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  What I Learned
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedEq.whatILearned.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-emerald-950/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <ListChecks className="h-3.5 w-3.5 text-emerald-600" />
                  Operating Steps
                </h4>
                <ol className="mt-3 space-y-2">
                  {selectedEq.sopSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-emerald-950/85">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-100 font-mono text-[10px] font-bold text-emerald-800">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-700" />
                  Safety &amp; Care
                </h4>
                <ul className="mt-2 space-y-1 text-xs text-emerald-950/85">
                  {selectedEq.safetyNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-emerald-900/10 pt-4 font-mono text-[11px] text-emerald-900/60">
                <span className="inline-flex items-center gap-1.5">
                  <Microscope className="h-3.5 w-3.5 text-emerald-700" />
                  DIU GEB Lab Instrument
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedEq(null)}
                  className="rounded-full bg-emerald-800 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </section>
  );
}
