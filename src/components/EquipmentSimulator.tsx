"use client";

import { useState } from "react";
import type { SimulatorKind } from "@/data/gebJourney";
import { bioAudio } from "@/components/BioAudioEngine";

export function EquipmentSimulator({ kind }: { kind: SimulatorKind }) {
  const [pipetteModel, setPipetteModel] = useState<"P20" | "P200" | "P1000">("P200");
  const [pipetteVol, setPipetteVol] = useState(100);
  const [objective, setObjective] = useState<4 | 10 | 40 | 100>(40);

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
          <span>Calibration Window</span>
          <span>Max: {specs.max} µL</span>
        </div>
      </div>
    );
  }

  const totalMag = objective * 10;
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-800">
          Objective Lens Selector (10× Eyepiece)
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
        {objective === 4 && "Scanning Lens (40×): Use coarse focus to locate the plant or animal section."}
        {objective === 10 && "Low Power (100×): Inspect overall tissue layers and vascular organization."}
        {objective === 40 && "High Dry (400×): FINE FOCUS ONLY — view plant cells, stomata, and animal nuclei."}
        {objective === 100 && "Oil Immersion (1000×): Requires immersion oil (n=1.515) for cellular & microbial detail."}
      </p>
    </div>
  );
}
