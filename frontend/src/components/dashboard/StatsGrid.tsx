"use client";
import { motion } from "framer-motion";
import { stagger } from "@/lib/motion";
import CountUp from "@/components/ui/CountUp";
import StatCard from "./StatCard";
import Sparkline from "./Sparkline";
import TierBar from "./TierBar";

const Big = ({ children, unit }: { children: React.ReactNode; unit: string }) => (
  <p className="flex items-baseline gap-1.5">
    <span className="font-mono text-5xl font-bold tracking-tight">{children}</span>
    <span className="text-sm text-neutral-500">{unit}</span>
  </p>
);

export default function StatsGrid() {
  return (
    <motion.div variants={stagger(0.1)} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Live Aggregated Throughput" badge="+14.2%/1h" className="pb-0!">
        <div className="mt-5"><Big unit="GB/s"><CountUp to={4.82} decimals={2} /></Big></div>
        <div className="-mx-5 mt-auto"><Sparkline /></div>
      </StatCard>

      <StatCard title="Sub Milliseconds Read Letancy" badge="NVMe Parity" dot>
        <div className="mt-5 flex items-baseline justify-between">
          <Big unit="ms"><CountUp to={0.38} decimals={2} /></Big>
          <span className="text-sm text-neutral-500">p95: 0.52ms</span>
        </div>
        <div className="mt-auto flex justify-between text-sm">
          <span className="text-neutral-500">p99 Latency: <b className="font-medium text-neutral-900">0.81 ms</b></span>
          <span className="text-red-600">Jitter: &lt; 0.04ms</span>
        </div>
      </StatCard>

      <StatCard title="Connected Compute Mounts" badge="5/5 Healthy" dot>
        <div className="mt-5"><Big unit="Nodes"><CountUp to={5} pad={2} /></Big></div>
        <div className="mt-auto flex items-center gap-3 text-[13px] text-neutral-500">
          <span>k8s-prod (24)</span><span className="h-6 w-px bg-neutral-300" />
          <span>gpu-workers (8)</span><span className="h-6 w-px bg-neutral-300" />
          <span>db-pool (6)</span>
        </div>
      </StatCard>

      <StatCard title="Auto Tiering Distributions" badge="-$4,230/mo">
        <div className="mt-5 flex items-baseline justify-between">
          <Big unit="TB Total"><CountUp to={240.5} decimals={1} /></Big>
          <span className="text-sm">66% Tiered Cold</span>
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <TierBar segments={[{ percent: 62, className: "bg-brand" }, { percent: 28, className: "bg-orange-300" }]} />
          <div className="flex justify-between text-[13px]">
            <span className="text-brand">82.4T NVMe</span>
            <span className="text-neutral-500">158.1T S3 Deep</span>
          </div>
        </div>
      </StatCard>
    </motion.div>
  );
}