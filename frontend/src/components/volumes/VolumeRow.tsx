"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, FolderClosed, Gauge, MoreVertical, SquareTerminal, Workflow } from "lucide-react";
import type { Volume } from "@/types";
import { fadeUp } from "@/lib/motion";
import IconButton from "@/components/ui/IconButton";
import TierBar from "@/components/dashboard/TierBar";
import StatusBadge from "./StatusBadge";

export const ROW_GRID = "grid grid-cols-[1.3fr_1.3fr_1.1fr_1fr_1.4fr_1fr] items-center";

export default function VolumeRow({ v }: { v: Volume }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(v.mount);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  const nvmePct = (v.nvmeTB / (v.nvmeTB + v.s3TB)) * 100;

  return (
    <motion.div variants={fadeUp} className={`${ROW_GRID} min-w-262.5 border-b border-neutral-200 px-6 py-6 transition-colors duration-150 ease-out hover:bg-neutral-50 last:border-0`}>
      <div>
        <p className="font-medium">{v.name}</p>
        <div className="mt-1 flex items-center gap-2 text-sm text-neutral-500">
          <FolderClosed className="size-3.5" /> {v.mount}
          <IconButton aria-label={copied ? "Mount path copied" : "Copy mount path"} onClick={copy} className="size-8 bg-neutral-100">
            {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          </IconButton>
        </div>
      </div>

      <div className="max-w-58.75">
        <p className="mb-1.5 text-xs">{v.usedTB}/{v.totalTB}TB</p>
        <TierBar segments={[{ percent: nvmePct, className: "bg-brand" }]} />
        <div className="mt-1.5 flex justify-between text-xs">
          <span className="text-brand">{v.nvmeTB}T NVMe</span>
          <span className="text-neutral-500">{v.s3TB}T S3 Deep</span>
        </div>
      </div>

      <div className="text-center">
        <p className="font-semibold">{v.throughputGBs.toFixed(2)} GB/s</p>
        <p className="text-sm text-neutral-500">{v.p99ms} ms p99</p>
      </div>

      <div className="flex items-center justify-center gap-2 font-medium">
        <Workflow className="size-4" /> {v.nodes} GPU Nodes
      </div>

      <div className="flex justify-center"><StatusBadge replicas={v.replicas} status={v.status} /></div>

      <div className="flex items-center justify-center gap-2">
        <IconButton className="size-10"><SquareTerminal className="size-5" /></IconButton>
        <IconButton className="size-10"><Gauge className="size-5" /></IconButton>
        <IconButton className="size-10 bg-transparent"><MoreVertical className="size-5" /></IconButton>
      </div>
    </motion.div>
  );
}