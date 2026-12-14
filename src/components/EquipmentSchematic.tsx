"use client";

import { motion } from "framer-motion";
import type { LabEquipment } from "@/data/gebJourney";

// All schematic accents harmonized strictly into modern shades of green & white
const greenShadeMap: Record<
  LabEquipment["accent"],
  { glow: string; stroke: string; badge: string }
> = {
  emerald: {
    glow: "from-emerald-100/80 via-emerald-50/40 to-white",
    stroke: "#059669",
    badge: "border-emerald-200 bg-emerald-100/90 text-emerald-900",
  },
  cyan: {
    glow: "from-green-100/75 via-emerald-50/35 to-white",
    stroke: "#047857",
    badge: "border-green-200 bg-green-100/90 text-emerald-900",
  },
  violet: {
    glow: "from-emerald-200/55 via-mint-50 to-white",
    stroke: "#065f46",
    badge: "border-emerald-300 bg-emerald-100 text-emerald-950",
  },
  amber: {
    glow: "from-lime-100/60 via-emerald-50/40 to-white",
    stroke: "#15803d",
    badge: "border-green-300 bg-green-50 text-green-900",
  },
};

export function EquipmentSchematic({
  kind,
  accent,
}: {
  kind: LabEquipment["simulator"];
  accent: LabEquipment["accent"];
}) {
  const pal = greenShadeMap[accent];

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-emerald-900/10 bg-[#f7fcfa]">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${pal.glow}`} />
      <div className="bio-grid pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative flex h-full w-full items-center justify-center p-4">
        {kind === "pcr" && (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="font-semibold text-emerald-900">95°C → 58°C → 72°C</span>
              <span className={`rounded-full border px-2 py-0.5 font-semibold ${pal.badge}`}>
                32 CYCLES
              </span>
            </div>
            <svg viewBox="0 0 260 66" className="h-16 w-full overflow-visible">
              <motion.path
                d="M 4 54 L 32 10 L 66 10 L 92 44 L 128 44 L 154 22 L 194 22 L 218 54 L 256 54"
                fill="none"
                stroke={pal.stroke}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.25 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
              <circle cx="48" cy="10" r="3.5" fill="#064e3b" />
              <circle cx="110" cy="44" r="3.5" fill="#10b981" />
              <circle cx="174" cy="22" r="3.5" fill="#059669" />
            </svg>
          </div>
        )}

        {kind === "centrifuge" && (
          <div className="flex items-center gap-5">
            <motion.svg
              viewBox="0 0 88 88"
              className="h-24 w-24"
              animate={{ rotate: 360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            >
              <circle cx="44" cy="44" r="38" fill="none" stroke="rgba(5,150,105,0.25)" strokeWidth="2" />
              <circle
                cx="44"
                cy="44"
                r="24"
                fill="none"
                stroke={pal.stroke}
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={(44 + Math.cos((deg * Math.PI) / 180) * 28).toFixed(2)}
                  cy={(44 + Math.sin((deg * Math.PI) / 180) * 28).toFixed(2)}
                  r="4.5"
                  fill="#ffffff"
                  stroke={pal.stroke}
                  strokeWidth="2.2"
                />
              ))}
              <circle cx="44" cy="44" r="7" fill={pal.stroke} />
            </motion.svg>
            <div className="font-mono text-xs">
              <div className="font-bold text-emerald-950">12,000 RPM</div>
              <div className="text-[10px] text-emerald-800/70">4.0°C · BALANCED</div>
            </div>
          </div>
        )}

        {kind === "gel" && (
          <div className="flex h-24 w-full max-w-[230px] items-stretch justify-between gap-2 rounded-xl border border-emerald-700/25 bg-emerald-950 p-2.5 shadow-inner">
            {[
              [14, 26, 40, 56, 72],
              [38],
              [38, 66],
              [38],
              [],
            ].map((bands, lane) => (
              <div key={lane} className="relative flex-1 rounded bg-emerald-900/50">
                <div className="mx-auto mt-1 h-1 w-3/4 rounded-sm bg-emerald-200/30" />
                {bands.map((top) => (
                  <motion.div
                    key={top}
                    animate={{ opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: lane * 0.2 }}
                    style={{ top: `${top}%` }}
                    className="absolute inset-x-1 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7]"
                  />
                ))}
              </div>
            ))}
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
              <div className="text-[10px] font-semibold text-emerald-700">2ND STOP BLOW-OUT</div>
            </div>
          </div>
        )}

        {kind === "spectro" && (
          <div className="w-full space-y-1.5">
            <div className="flex justify-between font-mono text-[10px]">
              <span className="font-semibold text-emerald-900">λ = 260 nm PEAK</span>
              <span className="font-semibold text-emerald-700">A260/A280 = 1.84</span>
            </div>
            <svg viewBox="0 0 260 66" className="h-16 w-full">
              <path
                d="M 5 58 C 45 58, 70 55, 95 14 C 115 -5, 130 30, 155 42 C 185 56, 220 58, 255 58"
                fill="none"
                stroke={pal.stroke}
                strokeWidth="2.6"
              />
              <motion.line
                x1="102"
                x2="102"
                y1="6"
                y2="60"
                stroke="#064e3b"
                strokeWidth="1.4"
                strokeDasharray="3 3"
                animate={{ x1: [85, 118, 102], x2: [85, 118, 102] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          </div>
        )}

        {kind === "laminar" && (
          <div className="w-full space-y-2.5">
            <div className="flex justify-between font-mono text-[10px] font-semibold text-emerald-900">
              <span>HEPA H14 VERTICAL FLOW</span>
              <span>0.45 m/s</span>
            </div>
            <div className="flex h-16 items-center justify-around rounded-xl border border-emerald-200 bg-white px-3 shadow-inner">
              {[0, 1, 2, 3, 4, 5].map((col) => (
                <motion.div
                  key={col}
                  animate={{ y: [-10, 12], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: col * 0.18 }}
                  className="h-6 w-0.5 rounded-full bg-gradient-to-b from-emerald-700 to-emerald-400"
                />
              ))}
            </div>
          </div>
        )}

        {kind === "autoclave" && (
          <div className="flex items-center gap-5">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-600/45 bg-white shadow-sm">
              <motion.div
                animate={{ scale: [0.94, 1.06, 0.94] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="text-center font-mono"
              >
                <div className="text-sm font-bold text-emerald-900">121°C</div>
                <div className="text-[9px] font-semibold text-emerald-700">15 PSI</div>
              </motion.div>
            </div>
            <div className="font-mono text-xs">
              <div className="font-bold text-emerald-950">SATURATED STEAM</div>
              <div className="text-[10px] font-semibold text-emerald-700">HOLD · 20 MIN</div>
              <div className="text-[10px] text-emerald-900/60">SPORE KILL VERIFIED</div>
            </div>
          </div>
        )}

        {kind === "microscope" && (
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
        )}
      </div>
    </div>
  );
}
