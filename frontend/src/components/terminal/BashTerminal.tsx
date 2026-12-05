"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import IconButton from "@/components/ui/IconButton";

const CMD = "curl -sSL https://nexusfs.dev/install.sh | sh && nexusfs mount vol-prod-postgres-wal /mnt/data";

export default function BashTerminal() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(CMD);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="overflow-hidden rounded-xl bg-neutral-100">
      <div className="flex items-center justify-between bg-neutral-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex gap-1">
            <i className="size-3 rounded-full bg-brand" />
            <i className="size-3 rounded-full bg-orange-400" />
            <i className="size-3 rounded-full bg-orange-300" />
          </span>
          <span className="font-medium">Bash Terminal</span>
        </div>
        <IconButton onClick={copy} className="size-12 bg-neutral-100">
          {copied ? <Check className="size-5 text-success" /> : <Copy className="size-5" />}
        </IconButton>
      </div>
      <pre className="overflow-x-auto px-8 py-16 font-mono text-[17px] text-neutral-700">
        <code>1. {CMD}</code>
      </pre>
    </div>
  );
}