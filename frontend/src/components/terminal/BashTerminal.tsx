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
      <div className="flex items-center justify-between bg-neutral-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex gap-1">
            <i className="size-2.5 rounded-full bg-brand" />
            <i className="size-2.5 rounded-full bg-orange-400" />
            <i className="size-2.5 rounded-full bg-orange-300" />
          </span>
          <span className="font-medium">Bash Terminal</span>
        </div>
        <IconButton aria-label={copied ? "Command copied" : "Copy command"} onClick={copy} className="size-9 bg-neutral-100">
          {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
        </IconButton>
      </div>
      <pre className="theme-scrollbar overflow-x-auto px-4 py-6 font-mono text-xs text-neutral-700 sm:px-5 sm:text-sm">
        <code>1. {CMD}</code>
      </pre>
    </div>
  );
}