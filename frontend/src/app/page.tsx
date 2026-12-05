"use client";
import { motion } from "framer-motion";
import { Plus, SquareTerminal } from "lucide-react";
import { stagger, fadeUp } from "@/lib/motion";
import Button from "@/components/ui/Button";
import FilterTabs from "@/components/dashboard/FilterTabs";
import StatsGrid from "@/components/dashboard/StatsGrid";
import VolumePoolsTable from "@/components/volumes/VolumePoolsTable";
import MountSection from "@/components/terminal/MountSection";

export default function Page() {
  return (
    <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="flex flex-col gap-3">
      <motion.div variants={fadeUp} className="flex flex-wrap items-start justify-between gap-4 px-2 pt-2">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight">Storage Volumes</h1>
          <p className="mt-4 text-lg">Distributed POSIX and NVMe-oF pools backed by automatic transparent S3 Glacier auto tiering.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" className="bg-white px-8 py-4"><SquareTerminal className="size-5" /> Connect a Server</Button>
          <Button className="px-8 py-4"><Plus className="size-5" /> Create Volume</Button>
        </div>
      </motion.div>

      <FilterTabs />
      <StatsGrid />
      <VolumePoolsTable />
      <MountSection />
    </motion.div>
  );
}