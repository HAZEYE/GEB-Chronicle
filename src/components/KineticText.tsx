"use client";

import { motion } from "framer-motion";

/**
 * Kinetic word-by-word blur-and-rise reveal.
 * Uses immediate mount animation for hero (as="h1") and safe viewport reveal for sections.
 */
export function KineticHeading({
  text,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const words = text.split(" ");
  const isHero = Tag === "h1";

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ y: 18, opacity: 0, filter: "blur(5px)" }}
          {...(isHero
            ? { animate: { y: 0, opacity: 1, filter: "blur(0px)" } }
            : {
                whileInView: { y: 0, opacity: 1, filter: "blur(0px)" },
                viewport: { once: true, amount: "some" },
              })}
          transition={{
            duration: 0.55,
            delay: idx * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mr-[0.26em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
