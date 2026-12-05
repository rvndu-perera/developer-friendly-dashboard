"use client";
import { Wifi, Workflow } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import BashTerminal from "./BashTerminal";

export default function MountSection() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-14 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <Workflow className="size-7" />
        </span>
        <h2 className="text-4xl font-semibold tracking-tight">Mount Volume to Any Server in Under 30s</h2>
      </div>

      <div className="mb-8 mt-3 flex flex-wrap items-start justify-between gap-4 pl-17">
        <p className="max-w-175 text-lg leading-snug tracking-wide text-neutral-600">
          Install the lightweight NexusFS kernel module and mount directly via high-speed NVMe-oF or POSIX fallback with sub-millisecond p99 latency.
        </p>
        <Button variant="outline" className="mr-4 px-6 py-4">
          <Wifi className="size-5" /> Run 5 sec Ping Test
        </Button>
      </div>

      <BashTerminal />
    </Card>
  );
}
// mount volume to any server