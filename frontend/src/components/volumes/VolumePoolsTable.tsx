"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PAGE_SIZE, volumes } from "@/data/volumes";
import { stagger } from "@/lib/motion";
import Card from "@/components/ui/Card";
import Pagination from "./Pagination";
import VolumeRow, { ROW_GRID } from "./VolumeRow";

const cols = ["Volume Name & Mount", "Tier Breakdown & Capacity", "Throughput & Latency", "Mounted Nodes", "Replication & Policy", "Actions"];

export default function VolumePoolsTable() {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(volumes.length / PAGE_SIZE);
  const rows = volumes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-5">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Provisioned Volume Pools</h2>
        <span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs text-neutral-500 sm:text-sm">POSIX / NVMe-oF Layer</span>
      </div>

      <div className="theme-scrollbar overflow-x-auto">
        <div className={`${ROW_GRID} min-w-262.5 bg-neutral-50 px-6 py-4 text-center text-sm font-medium`}>
          {cols.map((c) => <span key={c}>{c}</span>)}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={page} variants={stagger(0.08)} initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            {rows.map((v) => <VolumeRow key={v.id} v={v} />)}
          </motion.div>
        </AnimatePresence>
      </div>

      <Pagination page={page} pages={pages} showing={rows.length} total={volumes.length} onChange={setPage} />
    </Card>
  );
}