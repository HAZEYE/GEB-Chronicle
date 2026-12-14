"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Dna, Sparkles, Terminal } from "lucide-react";
import { gebJourney } from "@/data/gebJourney";
import { KineticHeading } from "@/components/KineticText";
import { bioAudio } from "@/components/BioAudioEngine";

const CODON_TABLE: Record<string, string> = {
  UUU: "Phe", UUC: "Phe", UUA: "Leu", UUG: "Leu",
  CUU: "Leu", CUC: "Leu", CUA: "Leu", CUG: "Leu",
  AUU: "Ile", AUC: "Ile", AUA: "Ile", AUG: "Met*",
  GUU: "Val", GUC: "Val", GUA: "Val", GUG: "Val",
  UCU: "Ser", UCC: "Ser", UCA: "Ser", UCG: "Ser",
  CCU: "Pro", CCC: "Pro", CCA: "Pro", CCG: "Pro",
  ACU: "Thr", ACC: "Thr", ACA: "Thr", ACG: "Thr",
  GCU: "Ala", GCC: "Ala", GCA: "Ala", GCG: "Ala",
  UAU: "Tyr", UAC: "Tyr", UAA: "STOP", UAG: "STOP",
  CAU: "His", CAC: "His", CAA: "Gln", CAG: "Gln",
  AAU: "Asn", AAC: "Asn", AAA: "Lys", AAG: "Lys",
  GAU: "Asp", GAC: "Asp", GAA: "Glu", GAG: "Glu",
  UGU: "Cys", UGC: "Cys", UGA: "STOP", UGG: "Trp",
  CGU: "Arg", CGC: "Arg", CGA: "Arg", CGG: "Arg",
  AGU: "Ser", AGC: "Ser", AGA: "Arg", AGG: "Arg",
  GGU: "Gly", GGC: "Gly", GGA: "Gly", GGG: "Gly",
};

const PRESETS = [
  { label: "GFP Chromophore", seq: "ATGAGTAAAGGAGAAGAACTTTTCACTGGAGTTGTC" },
  { label: "16S rRNA Primer Region", seq: "ATGGCTGGATTCCGGAACTGCATGCTAGCGTAA" },
  { label: "Insulin Signal Start", seq: "ATGGCCCTGTGGATGCGCCTCCTGCCCCTGCTG" },
];

const COMPLEMENT: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };

export function DnaPlayground() {
  const [rawSeq, setRawSeq] = useState(PRESETS[0].seq);

  const cleaned = rawSeq.toUpperCase().replace(/[^ATGC]/g, "").slice(0, 60);
  const complement = cleaned
    .split("")
    .map((b) => COMPLEMENT[b] ?? "")
    .join("");
  const mrna = cleaned.replace(/T/g, "U");

  const codons: { codon: string; aa: string }[] = [];
  for (let i = 0; i + 2 < mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3);
    codons.push({ codon, aa: CODON_TABLE[codon] ?? "???" });
  }

  const gcCount = (cleaned.match(/[GC]/g) ?? []).length;
  const atCount = cleaned.length - gcCount;
  const gcPct = cleaned.length > 0 ? Math.round((gcCount / cleaned.length) * 100) : 0;
  const tm =
    cleaned.length === 0
      ? 0
      : cleaned.length < 14
      ? 2 * atCount + 4 * gcCount
      : Math.round(64.9 + (41 * (gcCount - 16.4)) / cleaned.length);

  return (
    <section id="sequencer" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
            04 / Live Bio-Console &amp; Competencies
          </p>
          <KineticHeading
            text="Central dogma playground & technical skill matrix."
            className="mt-3 font-display text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-emerald-950/75 sm:text-base">
            Test any DNA coding strand below to transcribe mRNA, translate codons in real time,
            and inspect GC% &amp; melting temperature — paired with my growing DIU GEB wet-lab
            and bioinformatics toolkit.
          </p>
        </div>

        {/* Crisp White & Emerald Interactive DNA -> mRNA -> Protein Console */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-emerald-900/12 bg-white/92 p-6 shadow-[0_20px_60px_-24px_rgba(6,95,70,0.18)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-900/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-800">
              <Terminal className="h-4 w-4 text-emerald-600" />
              <span>LIVE DNA → mRNA → POLYPEPTIDE TRANSLATOR</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setRawSeq(preset.seq);
                    bioAudio.playTick(700);
                  }}
                  data-cursor="LOAD"
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-medium text-emerald-900 transition-colors hover:border-emerald-500 hover:bg-emerald-800 hover:text-white"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <label
                htmlFor="dna-input"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-900/70"
              >
                5&apos; → 3&apos; Coding DNA Strand (A, T, G, C only)
              </label>
              <input
                id="dna-input"
                type="text"
                value={rawSeq}
                onChange={(e) => setRawSeq(e.target.value)}
                spellCheck={false}
                placeholder="Type DNA bases e.g. ATGGCTGGATTC..."
                className="mt-2 w-full rounded-xl border border-emerald-300 bg-[#f8fcfa] px-4 py-3 font-mono text-sm font-semibold tracking-[0.16em] text-emerald-950 uppercase focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />

              <div className="mt-4 space-y-2.5 rounded-2xl border border-emerald-900/10 bg-emerald-50/55 p-4 font-mono text-xs">
                <div className="overflow-x-auto whitespace-nowrap">
                  <span className="mr-3 font-semibold text-emerald-900/55">3&apos; COMP:</span>
                  <span className="font-medium tracking-[0.14em] text-emerald-900">
                    {complement || "—"}
                  </span>
                </div>
                <div className="overflow-x-auto whitespace-nowrap">
                  <span className="mr-3 font-semibold text-emerald-900/55">5&apos; mRNA:</span>
                  <span className="font-semibold tracking-[0.14em] text-emerald-700">
                    {mrna || "—"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-5 lg:col-span-5">
              <div className="grid grid-cols-3 gap-3 font-mono">
                <div>
                  <div className="text-xl font-bold text-emerald-950">{cleaned.length}</div>
                  <div className="text-[10px] text-emerald-900/60">Base Pairs</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-emerald-700">{gcPct}%</div>
                  <div className="text-[10px] text-emerald-900/60">GC Content</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-800">{tm}°C</div>
                  <div className="text-[10px] text-emerald-900/60">Est. Tm</div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono text-[10px] text-emerald-900/65">
                  <span>AT ({100 - gcPct}%)</span>
                  <span>GC ({gcPct}%)</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-emerald-200/70">
                  <motion.div
                    animate={{ width: `${gcPct}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                    className="h-full bg-gradient-to-r from-emerald-800 to-emerald-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Translated Polypeptide Chain */}
          <div className="mt-6">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-900/70">
              <Dna className="h-3.5 w-3.5 text-emerald-600" />
              Translated Polypeptide Chain ({codons.length} codons)
            </div>
            <div className="flex flex-wrap gap-2">
              {codons.length === 0 ? (
                <span className="font-mono text-xs text-emerald-900/55">
                  Enter at least 3 nucleotides (e.g. ATG) to translate codons...
                </span>
              ) : (
                codons.map((c, idx) => (
                  <motion.div
                    key={`${c.codon}-${idx}`}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.02 }}
                    className={`rounded-xl border px-3 py-1.5 text-center font-mono ${
                      c.aa === "Met*"
                        ? "border-emerald-700 bg-emerald-800 text-white"
                        : c.aa === "STOP"
                        ? "border-emerald-950 bg-emerald-950 text-emerald-200"
                        : "border-emerald-200 bg-emerald-50/75 text-emerald-950"
                    }`}
                  >
                    <div className="text-xs font-bold">{c.aa}</div>
                    <div
                      className={`text-[9px] ${
                        c.aa === "Met*" || c.aa === "STOP"
                          ? "text-emerald-200"
                          : "text-emerald-900/55"
                      }`}
                    >
                      {c.codon}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 4-Track GEB Competency Matrix */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {gebJourney.competencies.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-emerald-900/12 bg-white/90 p-6 shadow-[0_14px_40px_-20px_rgba(6,95,70,0.14)] backdrop-blur-xl transition-colors hover:border-emerald-500/45"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-emerald-950">
                  {group.category}
                </h3>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                  <Sparkles className="h-3 w-3 text-emerald-600" />
                  {group.level}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-emerald-900/10 bg-[#f6fbf8] px-3 py-1.5 font-mono text-xs text-emerald-950 transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
