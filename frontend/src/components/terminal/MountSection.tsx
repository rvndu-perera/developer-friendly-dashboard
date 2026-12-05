"use client";
import { Wifi, Workflow } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import BashTerminal from "./BashTerminal";

export default function MountSection() {
  return (
    <Card className="rounded-2xl p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <Workflow className="size-5" />
        </span>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Mount Volume to Any Server in Under 30s</h2>
      </div>

      <div className="mb-4 mt-3 flex flex-wrap items-center justify-between gap-3 sm:pl-14">
        <p className="max-w-175 text-sm leading-snug text-neutral-600 sm:text-base">
          Install the lightweight NexusFS kernel module and mount directly via high-speed NVMe-oF or POSIX fallback with sub-millisecond p99 latency.
        </p>
        <Button variant="outline" className="px-4 py-2.5">
          <Wifi className="size-4" /> Run 5 sec Ping Test
        </Button>
      </div>

      <BashTerminal />
    </Card>
  );
}
// mount volume to any server