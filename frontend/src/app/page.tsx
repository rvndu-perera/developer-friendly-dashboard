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
    <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="flex min-w-0 flex-col gap-3">
      <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-3 px-1 py-1">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Storage Volumes</h1>
          <p className="mt-2 max-w-3xl text-sm text-neutral-600 sm:text-base">Distributed POSIX and NVMe-oF pools backed by automatic transparent S3 Glacier auto tiering.</p>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <Button variant="secondary" className="flex-1 bg-white px-4 py-2.5 sm:flex-none"><SquareTerminal className="size-4" /> Connect a Server</Button>
          <Button className="flex-1 px-4 py-2.5 sm:flex-none"><Plus className="size-4" /> Create Volume</Button>
        </div>
      </motion.div>

      <FilterTabs />
      <StatsGrid />
      <VolumePoolsTable />
      <MountSection />
    </motion.div>
  );
}