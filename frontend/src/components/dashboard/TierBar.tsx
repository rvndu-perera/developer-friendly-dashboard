"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Segment = { percent: number; className: string };

export default function TierBar({ segments, className }: { segments: Segment[]; className?: string }) {
  return (
    <div className={cn("flex h-2.5 w-full overflow-hidden rounded-full bg-neutral-100", className)}>
      {segments.map((s, i) => (
        <motion.div
          key={i}
          className={cn("h-full", s.className)}
          initial={{ width: 0 }}
          whileInView={{ width: `${s.percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 + i * 0.15 }}
        />
      ))}
    </div>
  );
}