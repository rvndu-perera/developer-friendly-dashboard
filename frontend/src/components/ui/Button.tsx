"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  danger: "bg-brand-dark text-white",
  secondary: "bg-neutral-50 text-neutral-900 hover:bg-neutral-100",
  outline: "border border-brand text-brand bg-white",
  ghost: "border border-neutral-400 text-neutral-700 bg-transparent",
} as const;

type Props = HTMLMotionProps<"button"> & { variant?: keyof typeof variants };

export default function Button({ variant = "primary", className, ...props }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}