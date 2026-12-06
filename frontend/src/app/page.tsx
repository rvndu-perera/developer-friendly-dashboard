"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Plus, SquareTerminal } from "lucide-react";
import { stagger, fadeUp } from "@/lib/motion";
import Button from "@/components/ui/Button";
import ConnectServerDrawer from "@/components/terminal/ConnectServerDrawer";
import FilterTabs from "@/components/dashboard/FilterTabs";
import StatsGrid from "@/components/dashboard/StatsGrid";
import VolumePoolsTable from "@/components/volumes/VolumePoolsTable";
import CreateVolumeDialog from "@/components/volumes/CreateVolumeDialog";
import MountSection from "@/components/terminal/MountSection";

export default function Page() {
  const [isConnectDrawerOpen, setIsConnectDrawerOpen] = useState(false);
  const [isCreateVolumeOpen, setIsCreateVolumeOpen] = useState(false);
  const closeConnectDrawer = useCallback(() => setIsConnectDrawerOpen(false), []);
  const closeCreateVolumeDialog = useCallback(() => setIsCreateVolumeOpen(false), []);

  return (
    <>
      <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="flex min-w-0 flex-col gap-3">
        <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-3 px-1 py-1">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Storage Volumes</h1>
            <p className="mt-2 max-w-3xl text-sm text-neutral-600 sm:text-base">Distributed POSIX and NVMe-oF pools backed by automatic transparent S3 Glacier auto tiering.</p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button
              variant="secondary"
              onClick={() => setIsConnectDrawerOpen(true)}
              className="w-full bg-white px-4 py-2.5 sm:w-auto"
            >
              <SquareTerminal className="size-4" /> Connect a Server
            </Button>
            <Button
              onClick={() => setIsCreateVolumeOpen(true)}
              className="w-full px-4 py-2.5 sm:w-auto"
            >
              <Plus className="size-4" /> Create Volume
            </Button>
          </div>
        </motion.div>

        <FilterTabs />
        <StatsGrid />
        <VolumePoolsTable />
        <MountSection />
      </motion.div>

      <AnimatePresence>
        {isConnectDrawerOpen && <ConnectServerDrawer onClose={closeConnectDrawer} />}
      </AnimatePresence>
      <AnimatePresence>
        {isCreateVolumeOpen && <CreateVolumeDialog onClose={closeCreateVolumeDialog} />}
      </AnimatePresence>
    </>
  );
}