"use client";

import { useEffect, useRef, useState } from "react";

export function MicroscopeCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    document.body.classList.add("custom-reticle-active");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: pos.x, y: pos.y };
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], [data-cursor], input, textarea"
      ) as HTMLElement | null;

      if (interactive) {
        setHovering(true);
        setLabel(interactive.getAttribute("data-cursor") || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);
    const onPointerDown = () => {
      setLabel("");
      setHovering(false);
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-reticle-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[200] hidden transition-opacity duration-300 md:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Crisp forest-emerald center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-emerald-700 shadow-[0_0_10px_rgba(5,150,105,0.65)]"
      />

      {/* Lagging microscope reticle ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ${
          hovering
            ? "-ml-7 -mt-7 h-14 w-14 border-emerald-600 bg-emerald-500/12 shadow-[0_0_24px_rgba(5,150,105,0.2)]"
            : "-ml-5 -mt-5 h-10 w-10 border-emerald-600/45 bg-white/10"
        }`}
      >
        <span className="absolute -top-1 h-1.5 w-px bg-emerald-700/75" />
        <span className="absolute -bottom-1 h-1.5 w-px bg-emerald-700/75" />
        <span className="absolute -left-1 h-px w-1.5 bg-emerald-700/75" />
        <span className="absolute -right-1 h-px w-1.5 bg-emerald-700/75" />

        {label && (
          <span className="rounded-full bg-emerald-900 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-widest text-white shadow-sm">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
