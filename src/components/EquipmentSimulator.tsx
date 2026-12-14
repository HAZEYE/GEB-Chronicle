"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { SimulatorKind } from "@/data/gebJourney";
import { bioAudio } from "@/components/BioAudioEngine";

export function EquipmentSimulator({ kind }: { kind: SimulatorKind }) {
  const [pcrStep, setPcrStep] = useState<0 | 1 | 2>(0);
  const [pcrCycles, setPcrCycles] = useState(32);

  const [rpm, setRpm] = useState(12000);
  const [radiusCm, setRadiusCm] = useState(8.5);

  const [agarosePct, setAgarosePct] = useState<0.8 | 1.0 | 2.0>(1.0);
  const [selectedBandBp, setSelectedBandBp] = useState(1500);

  const [pipetteModel, setPipetteModel] = useState<"P20" | "P200" | "P1000">("P200");
  const [pipetteVol, setPipetteVol] = useState(100);

  const [a260, setA260] = useState(0.55);
  const [a280, setA280] = useState(0.3);

  const [hoodSteps, setHoodSteps] = useState([true, true, false, false]);
  const [autoPhase, setAutoPhase] = useState<0 | 1 | 2>(1);
  const [objective, setObjective] = useState<4 | 10 | 40 | 100>(100);

  if (kind === "pcr") {
    const phases = [
      {
        name: "Denaturation",
        temp: "95°C",
        time: "30 sec",
        desc: "Hydrogen bonds break — dsDNA melts into two single-stranded templates.",
      },
      {
        name: "Annealing",
        temp: "58°C",
        time: "30 sec",
        desc: "Forward & reverse primers hybridize specifically to flanking target sequences.",
      },
      {
        name: "Extension",
        temp: "72°C",
        time: "60–90 sec",
        desc: "Taq DNA polymerase synthesizes complementary strands in the 5' → 3' direction.",
      },
    ];
    const active = phases[pcrStep];
    const copies = Math.pow(2, pcrCycles).toExponential(2);

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Interactive PCR Cycle Console
          </span>
          <span className="font-mono text-xs text-emerald-950">
            Theoretical Amplification:{" "}
            <strong className="text-emerald-700">{copies}×</strong>
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {phases.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setPcrStep(idx as 0 | 1 | 2);
                bioAudio.playTick(540 + idx * 110);
              }}
              className={`rounded-xl border px-3 py-2 text-left transition-all ${
                pcrStep === idx
                  ? "border-emerald-700 bg-emerald-800 text-white shadow-sm"
                  : "border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400"
              }`}
            >
              <div className="font-mono text-xs font-bold">{p.temp}</div>
              <div className="text-[11px] opacity-85">{p.name}</div>
            </button>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-emerald-950/85">
          <strong className="text-emerald-950">
            {active.name} ({active.time}):
          </strong>{" "}
          {active.desc}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <label className="font-mono text-[11px] text-emerald-900">
            Cycles: <span className="font-bold text-emerald-700">{pcrCycles}×</span>
          </label>
          <input
            type="range"
            min={20}
            max={40}
            value={pcrCycles}
            onChange={(e) => setPcrCycles(Number(e.target.value))}
            className="flex-1 accent-emerald-700"
          />
        </div>
      </div>
    );
  }

  if (kind === "centrifuge") {
    const rcf = Math.round(1.118e-5 * radiusCm * rpm * rpm);
    const spinDuration = Math.max(0.25, 3.6 - (rpm / 15000) * 3.2);

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Live RPM → RCF (×g) Calculator
          </span>
          <span className="font-mono text-sm font-bold text-emerald-800">
            {rcf.toLocaleString()} ×g
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: spinDuration, repeat: Infinity, ease: "linear" }}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-emerald-700 bg-white font-mono text-[10px] font-bold text-emerald-800"
          >
            ROTOR
          </motion.div>

          <div className="flex-1 space-y-2.5">
            <div>
              <div className="flex justify-between font-mono text-[11px] text-emerald-900/75">
                <span>Speed (RPM)</span>
                <span className="font-semibold text-emerald-950">
                  {rpm.toLocaleString()} RPM
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={15000}
                step={500}
                value={rpm}
                onChange={(e) => setRpm(Number(e.target.value))}
                className="w-full accent-emerald-700"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono text-[11px] text-emerald-900/75">
                <span>Rotor Radius (r)</span>
                <span className="font-semibold text-emerald-950">{radiusCm.toFixed(1)} cm</span>
              </div>
              <input
                type="range"
                min={5}
                max={12}
                step={0.5}
                value={radiusCm}
                onChange={(e) => setRadiusCm(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "gel") {
    const bands = [
      { bp: 3000, label: "3.0 kb", baseTop: 22 },
      { bp: 1500, label: "1.5 kb (16S rRNA)", baseTop: 42 },
      { bp: 750, label: "750 bp", baseTop: 62 },
      { bp: 250, label: "250 bp", baseTop: 80 },
    ];
    const factor = agarosePct === 0.8 ? 1.1 : agarosePct === 1.0 ? 1.0 : 0.82;

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Interactive Gel Migration Inspector
          </span>
          <div className="flex gap-1.5">
            {([0.8, 1.0, 2.0] as const).map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => {
                  setAgarosePct(pct);
                  bioAudio.playTick(680);
                }}
                className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] ${
                  agarosePct === pct
                    ? "bg-emerald-800 font-semibold text-white"
                    : "border border-emerald-200 bg-white text-emerald-900"
                }`}
              >
                {pct}% Agarose
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-4">
          <div className="relative h-32 w-28 shrink-0 rounded-xl border border-emerald-700/30 bg-emerald-950 p-2">
            {bands.map((b) => (
              <button
                key={b.bp}
                type="button"
                onClick={() => setSelectedBandBp(b.bp)}
                style={{ top: `${Math.min(86, b.baseTop * factor)}%` }}
                className={`absolute inset-x-3 h-2 rounded-full transition-all ${
                  selectedBandBp === b.bp
                    ? "bg-emerald-300 shadow-[0_0_12px_#6ee7b7]"
                    : "bg-emerald-500/60 hover:bg-emerald-300"
                }`}
                aria-label={`Select ${b.label} band`}
              />
            ))}
          </div>
          <div className="space-y-1.5 text-xs text-emerald-950/80">
            <div className="font-mono font-bold text-emerald-800">
              Selected Band: {selectedBandBp} bp
            </div>
            <p>
              At <strong>{agarosePct}% agarose</strong>, tighter pore matrices slow large fragments
              and sharpen separation of smaller amplicons.
            </p>
            <p className="font-mono text-[10px] text-emerald-900/55">
              Click any green fluorescence band or switch % agarose above.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "pipette") {
    const specs = {
      P20: { min: 2, max: 20, tip: "Clear / Yellow 20 µL Tip" },
      P200: { min: 20, max: 200, tip: "Yellow 200 µL Tip" },
      P1000: { min: 100, max: 1000, tip: "Blue 1000 µL Tip" },
    }[pipetteModel];

    const clamped = Math.min(specs.max, Math.max(specs.min, pipetteVol));

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Micropipette Volume &amp; Tip Selector
          </span>
          <div className="flex gap-1.5">
            {(["P20", "P200", "P1000"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setPipetteModel(m);
                  setPipetteVol(m === "P20" ? 10 : m === "P200" ? 100 : 500);
                  bioAudio.playTick(660);
                }}
                className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] ${
                  pipetteModel === m
                    ? "bg-emerald-800 font-semibold text-white"
                    : "border border-emerald-200 bg-white text-emerald-900"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-xs">
          <span className="text-emerald-900/75">{specs.tip}</span>
          <span className="text-base font-bold text-emerald-800">{clamped} µL</span>
        </div>

        <input
          type="range"
          min={specs.min}
          max={specs.max}
          value={clamped}
          onChange={(e) => setPipetteVol(Number(e.target.value))}
          className="mt-2 w-full accent-emerald-700"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-emerald-900/55">
          <span>Min: {specs.min} µL</span>
          <span>Optimal Calibration Window</span>
          <span>Max: {specs.max} µL</span>
        </div>
      </div>
    );
  }

  if (kind === "spectro") {
    const ratio = a280 > 0 ? a260 / a280 : 0;
    const concNgUl = Math.round(a260 * 50 * 10);
    const diagnosis =
      ratio >= 1.75 && ratio <= 1.95
        ? "Pure dsDNA (Optimal)"
        : ratio < 1.75
        ? "Protein / Phenol Carryover"
        : "Possible RNA Presence";

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Live DNA Purity (A260 / A280) Diagnostic
          </span>
          <span className="font-mono text-xs font-bold text-emerald-800">
            Ratio {ratio.toFixed(2)} · {diagnosis}
          </span>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <div className="flex justify-between font-mono text-[11px] text-emerald-900/75">
              <span>A260 (Nucleic Acid)</span>
              <span className="font-semibold text-emerald-950">{a260.toFixed(2)} AU</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1.2}
              step={0.02}
              value={a260}
              onChange={(e) => setA260(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />
          </div>
          <div>
            <div className="flex justify-between font-mono text-[11px] text-emerald-900/75">
              <span>A280 (Protein)</span>
              <span className="font-semibold text-emerald-950">{a280.toFixed(2)} AU</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.8}
              step={0.02}
              value={a280}
              onChange={(e) => setA280(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="mt-2 font-mono text-[11px] text-emerald-900/75">
          Est. dsDNA Concentration (1:10 dil.):{" "}
          <strong className="text-emerald-950">{concNgUl} ng/µL</strong>
        </div>
      </div>
    );
  }

  if (kind === "laminar") {
    const labels = [
      "1. Run 254 nm UV-C Sterilization (15 min)",
      "2. Switch UV OFF & Start HEPA Blower",
      "3. Wipe Work Deck with 70% Ethanol",
      "4. Sanitize Gloved Hands & Bottles Before Entry",
    ];
    const allReady = hoodSteps.every(Boolean);

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Interactive Sterile Hood Readiness Check
          </span>
          <span className="font-mono text-[10px] font-bold text-emerald-800">
            {allReady ? "ASEPTIC ZONE READY" : "COMPLETE PRE-CHECK"}
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          {labels.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setHoodSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                bioAudio.playTick(580 + idx * 60);
              }}
              className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-1.5 text-left text-xs transition-colors ${
                hoodSteps[idx]
                  ? "border-emerald-600 bg-emerald-800 text-white"
                  : "border-emerald-200 bg-white text-emerald-900"
              }`}
            >
              <span className="font-mono">{hoodSteps[idx] ? "[✓]" : "[ ]"}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "autoclave") {
    const stages = [
      {
        title: "Purge & Heat-Up",
        temp: "100°C",
        psi: "5 psi",
        note: "Displacing trapped cold air with saturated steam.",
      },
      {
        title: "Sterilization Hold",
        temp: "121°C",
        psi: "15 psi",
        note: "Holding 15–20 min to destroy vegetative cells & endospores.",
      },
      {
        title: "Slow Exhaust",
        temp: "85°C",
        psi: "0 psi",
        note: "Safe to crack lid only once gauge reads 0 psi!",
      },
    ];
    const current = stages[autoPhase];

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
            Autoclave Cycle Stage Inspector
          </span>
          <span className="font-mono text-xs font-bold text-emerald-900">
            {current.temp} · {current.psi}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {stages.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                setAutoPhase(idx as 0 | 1 | 2);
                bioAudio.playTick(520 + idx * 90);
              }}
              className={`rounded-lg border px-2.5 py-2 text-left font-mono text-[10px] transition-all ${
                autoPhase === idx
                  ? "border-emerald-700 bg-emerald-800 font-semibold text-white"
                  : "border-emerald-200 bg-white text-emerald-900"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-xs text-emerald-950/80">{current.note}</p>
      </div>
    );
  }

  const totalMag = objective * 10;
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
          Objective Turret Simulator (10× Eyepiece)
        </span>
        <span className="font-mono text-xs font-bold text-emerald-900">
          Total Magnification: {totalMag}×
        </span>
      </div>
      <div className="mt-3 flex gap-2">
        {([4, 10, 40, 100] as const).map((lens) => (
          <button
            key={lens}
            type="button"
            onClick={() => {
              setObjective(lens);
              bioAudio.playTick(500 + lens * 4);
            }}
            className={`flex-1 rounded-lg border py-1.5 font-mono text-xs transition-all ${
              objective === lens
                ? "border-emerald-700 bg-emerald-800 font-semibold text-white"
                : "border-emerald-200 bg-white text-emerald-900"
            }`}
          >
            {lens}× {lens === 100 ? "Oil" : ""}
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-xs text-emerald-950/80">
        {objective === 4 && "Scanning Lens (40× total): Use coarse focus to locate specimen area."}
        {objective === 10 && "Low Power (100× total): Inspect tissue layers & yeast colonies."}
        {objective === 40 && "High Dry (400× total): FINE FOCUS ONLY — view eukaryotic nuclei & mitosis."}
        {objective === 100 &&
          "Oil Immersion (1000× total): Add 1 drop immersion oil (n=1.515) to resolve Gram-stained bacteria."}
      </p>
    </div>
  );
}
