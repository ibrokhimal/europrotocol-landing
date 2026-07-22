"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BLOBS = [
  {
    className:
      "top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-gradient-to-br from-blue-400/40 via-blue-200/30 to-white/10",
    duration: 22,
    delay: 0,
  },
  {
    className:
      "top-[20%] right-[-15%] w-[50vw] h-[50vw] bg-gradient-to-br from-sky-300/30 via-blue-500/20 to-white/10 hidden sm:block",
    duration: 26,
    delay: 2,
  },
  {
    className:
      "bottom-[-15%] left-[10%] w-[45vw] h-[45vw] bg-gradient-to-tr from-blue-600/30 via-sky-300/20 to-white/10",
    duration: 30,
    delay: 4,
  },
  {
    className:
      "bottom-[5%] right-[5%] w-[35vw] h-[35vw] bg-gradient-to-tl from-blue-300/30 via-white/20 to-blue-100/10 hidden sm:block",
    duration: 20,
    delay: 1,
  },
];

export function LiquidBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      data-testid="liquid-background"
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          data-testid="liquid-blob"
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, 40, -30, 0],
                  y: [0, -30, 20, 0],
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={{
            duration: blob.duration,
            delay: blob.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
