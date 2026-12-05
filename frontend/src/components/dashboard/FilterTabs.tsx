"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, LayoutList } from "lucide-react";
import { cn } from "@/lib/utils";
import Card from "@/components/ui/Card";
import IconButton from "@/components/ui/IconButton";

const tabs = ["All Volumes (3)", "NVME Fast Tier (5)", "Hybrid Tier(2)", "Degraded/Alerts(0)"];

export default function FilterTabs() {
  const [active, setActive] = useState(0);
  return (
    <Card className="flex flex-wrap items-center justify-between gap-4 px-8 py-4">
      <div className="flex items-center gap-12">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActive(i)}
            className={cn("relative flex items-center gap-2 py-2 text-[15px] transition-colors", active === i ? "font-semibold text-brand" : "text-neutral-500")}
          >
            {i === 3 && <span className="size-2.5 rounded-full bg-orange-400" />}
            {t}
            {active === i && <motion.span layoutId="tab-underline" className="absolute inset-x-0 -bottom-1 h-0.5 rounded bg-brand" />}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <label className="flex w-102.5 max-w-full items-center gap-3 rounded-xl bg-neutral-100 px-4 py-3.5">
          <Filter className="size-4 text-neutral-500" />
          <input placeholder="Filter by mount path" className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500" />
        </label>
        <IconButton className="size-12"><LayoutList className="size-5" /></IconButton>
      </div>
    </Card>
  );
}