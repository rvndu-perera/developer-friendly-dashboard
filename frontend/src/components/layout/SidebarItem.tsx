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
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:px-2",
          active
            ? "bg-brand-soft text-brand"
            : "text-neutral-500 hover:bg-brand-soft hover:text-brand"
        )}
      >
        <Icon className="size-4 shrink-0" strokeWidth={1.5} />
        {label}
      </motion.a>
    </motion.li>
  );
}