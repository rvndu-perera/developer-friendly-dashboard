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
    <Card className="flex flex-col items-stretch gap-3 rounded-2xl px-4 py-3 md:flex-row md:flex-wrap md:items-center md:justify-between lg:px-5">
      <div className="flex min-w-0 flex-nowrap items-center gap-x-5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden md:flex-1 md:basis-100 md:flex-wrap md:gap-y-2 md:overflow-x-visible">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActive(i)}
            className={cn("relative flex shrink-0 items-center gap-2 whitespace-nowrap py-2 text-xs transition-colors sm:text-sm", active === i ? "font-semibold text-brand" : "text-neutral-500")}
          >
            {i === 3 && <span className="size-2.5 rounded-full bg-orange-400" />}
            {t}
            {active === i && <motion.span layoutId="tab-underline" className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-brand" />}
          </button>
        ))}
      </div>
      <div className="flex min-w-0 items-center gap-2 md:flex-none">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5 md:w-56 md:flex-none">
          <Filter className="size-4 text-neutral-500" />
          <input placeholder="Filter by mount path" className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500" />
        </label>
        <IconButton aria-label="Change volume view" className="size-10 shrink-0">
          <LayoutList className="size-4" />
        </IconButton>
      </div>
    </Card>
  );
}