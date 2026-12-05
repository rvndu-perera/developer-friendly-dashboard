"use client";
import { motion } from "framer-motion";

const line = "M0 18 C50 -4 110 4 180 30 S300 52 340 26 S356 10 360 8";

export default function Sparkline() {
  return (
    <svg viewBox="0 0 360 72" preserveAspectRatio="none" className="h-[72px] w-full">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff4d0d" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff4d0d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={`${line} L360 72 L0 72 Z`} fill="url(#spark)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }} />
      <motion.path
        d={line}
        fill="none"
        stroke="#ff4d0d"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
    </svg>
  );
}
// anumated svg path. 