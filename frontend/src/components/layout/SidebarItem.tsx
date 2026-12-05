"use client";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";

export default function SidebarItem({ label, icon: Icon, active }: { label: string; icon: LucideIcon; active?: boolean }) {
  return (
    <motion.li variants={fadeUp}>
      <motion.a
        href="#"
        whileHover={{ x: 4 }}
        className={cn(
          "flex items-center gap-3 rounded-lg px-1 py-3 text-[17px] transition-colors",
          active ? "text-brand" : "text-neutral-500 hover:text-neutral-900"
        )}
      >
        <Icon className="size-5" strokeWidth={1.5} />
        {label}
      </motion.a>
    </motion.li>
  );
}