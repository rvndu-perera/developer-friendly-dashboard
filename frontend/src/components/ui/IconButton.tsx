"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export default function IconButton({ className, ...props }: HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className={cn("flex size-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600", className)}
      {...props}
    />
  );
}