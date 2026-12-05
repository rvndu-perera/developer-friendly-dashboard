"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";

export default function Card({ className, ...props }: HTMLMotionProps<"section">) {
  return <motion.section variants={fadeUp} className={cn("rounded-3xl bg-white", className)} {...props} />;
}