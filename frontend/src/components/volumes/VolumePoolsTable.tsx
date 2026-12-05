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
      <div className="flex items-center justify-between px-6 py-6">
        <h2 className="text-4xl font-semibold tracking-tight">Provisioned Volume Pools</h2>
        <span className="rounded-full bg-neutral-100 px-7 py-3 text-neutral-500">POSIX / NVMe-oF Layer</span>
      </div>

      <div className={`${ROW_GRID} bg-neutral-50 px-10 py-6 text-center text-[17px] font-medium`}>
        {cols.map((c) => <span key={c}>{c}</span>)}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={page} variants={stagger(0.08)} initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
          {rows.map((v) => <VolumeRow key={v.id} v={v} />)}
        </motion.div>
      </AnimatePresence>

      <Pagination page={page} pages={pages} showing={rows.length} total={volumes.length} onChange={setPage} />
    </Card>
  );
}