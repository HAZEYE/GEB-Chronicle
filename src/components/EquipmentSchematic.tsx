"use client";

import { motion } from "framer-motion";
import type { SimulatorKind } from "@/data/gebJourney";

export function EquipmentSchematic({
  kind,
}: {
  kind: SimulatorKind;
  accent?: string;
}) {
  return (
    <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-emerald-900/10 bg-[#f7fcfa]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-100/75 via-emerald-50/35 to-white" />
      <div className="bio-grid pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative flex h-full w-full items-center justify-center p-4">
        {kind === "microscope" && (
          <div className="flex items-center gap-6">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-emerald-500/45"
              />
              <div className="absolute inset-3 rounded-full border border-emerald-700/35" />
              <div className="h-px w-full bg-emerald-700/25" />
              <div className="absolute h-full w-px bg-emerald-700/25" />
              <div className="h-5 w-8 rounded-full border-2 border-emerald-700 bg-emerald-300/60 shadow-sm" />
            </div>
            <div className="font-mono text-xs">
              <div className="font-bold text-emerald-950">40× – 1000×</div>
              <div className="mt-1 text-[10px] text-emerald-800/75">PLANT &amp; ANIMAL LABS</div>
              <div className="text-[10px] font-semibold text-emerald-700">LED ILLUMINATION</div>
            </div>
          </div>
        )}

        {kind === "pipette" && (
          <div className="flex items-center gap-6">
            <div className="relative flex h-24 w-10 flex-col items-center">
              <div className="h-3 w-5 rounded-t bg-emerald-800" />
              <div className="h-11 w-3.5 rounded-sm border border-emerald-700 bg-white" />
              <div className="flex h-10 w-2.5 flex-col justify-end overflow-hidden rounded-b-full border border-emerald-500 bg-emerald-50">
                <motion.div
                  animate={{ height: ["20%", "85%", "20%"] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full rounded-b-full bg-emerald-500"
                />
              </div>
            </div>
            <div className="font-mono text-xs">
              <div className="font-bold text-emerald-950">P200 · 100.0 µL</div>
              <div className="mt-1 text-[10px] text-emerald-800/75">1ST STOP ASPIRATE</div>
              <div className="text-[10px] font-semibold text-emerald-700">2ND STOP DISPENSE</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
