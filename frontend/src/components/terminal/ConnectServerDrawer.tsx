"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";

const connectionMethods = [
  {
    name: "Kernel POSIX",
    steps: [
      {
        title: "Install NexusFS Kernel Client",
        command: "curl -sSL https://nexusfs.dev/install.sh | sudo bash",
      },
      {
        title: "Authenticate Cluster Node",
        command: "nexusfs auth --token nxs_live_REPLACE_WITH_YOUR_TOKEN",
      },
      {
        title: "Attach to Filesystem",
        command: "nexusfs mount vol-prod-postgres-wal /mnt/data",
      },
    ],
  },
  {
    name: "NVMe-oF (RDMA)",
    steps: [
      {
        title: "Install NexusFS Kernel Client",
        command: "curl -sSL https://nexusfs.dev/install.sh | sudo bash",
      },
      {
        title: "Authenticate Cluster Node",
        command: "nexusfs auth --token YOUR_CLUSTER_TOKEN",
      },
      {
        title: "Attach over NVMe-oF",
        command: "nexusfs mount vol-prod-postgres-wal /mnt/data --transport rdma",
      },
    ],
  },
  {
    name: "K8s CSI",
    steps: [
      {
        title: "Install NexusFS CSI Driver",
        command: "helm repo add nexusfs https://nexusfs.dev/charts && helm repo update",
      },
      {
        title: "Authenticate Cluster Node",
        command: "kubectl create secret generic nexusfs-auth --from-literal=token=YOUR_CLUSTER_TOKEN",
      },
      {
        title: "Attach to Kubernetes",
        command: "kubectl apply -f nexusfs-csi.yaml",
      },
    ],
  },
];

function CommandStep({ title, command }: { title: string; command: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <section>
      <h3 className="mb-2 px-2 text-base font-semibold sm:text-lg">{title}</h3>
      <div className="overflow-hidden rounded-xl bg-neutral-50">
        <div className="flex items-center justify-between bg-neutral-200 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex gap-1" aria-hidden="true">
              <i className="size-3 rounded-full bg-brand" />
              <i className="size-3 rounded-full bg-orange-400" />
              <i className="size-3 rounded-full bg-orange-300" />
            </span>
            <span className="text-sm font-semibold text-neutral-600 sm:text-base">Bash Terminal</span>
          </div>
          <button
            type="button"
            onClick={copyCommand}
            aria-label={copied ? "Command copied" : "Copy command"}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-neutral-50 text-neutral-500 transition-colors hover:bg-white"
          >
            {copied ? <Check className="size-5 text-success" /> : <Copy className="size-5" />}
          </button>
        </div>
        <div className="theme-scrollbar overflow-x-auto px-4 py-5 sm:px-5">
          <code className="whitespace-nowrap font-mono text-sm text-neutral-600 sm:text-base">
            {command}
          </code>
        </div>
      </div>
      {copyError && (
        <p role="status" className="mt-1 px-2 text-xs text-red-600">
          Could not copy the command. Please copy it manually.
        </p>
      )}
    </section>
  );
}

export default function ConnectServerDrawer({ onClose }: { onClose: () => void }) {
  const [activeMethod, setActiveMethod] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
      <motion.div
        className="fixed inset-0 z-50 flex justify-end bg-black/25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.aside
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-server-title"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
          className="flex h-dvh w-full max-w-170 flex-col bg-white shadow-2xl"
        >
          <header className="flex shrink-0 items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12">
            <h2 id="connect-server-title" className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Connect Compute Node
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close connect server panel"
              className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500 transition-colors hover:bg-neutral-200"
            >
              <X className="size-5" />
            </button>
          </header>

          <div className="mx-5 mt-5 grid shrink-0 grid-cols-3 rounded-xl bg-neutral-100 p-1.5 sm:mx-8 sm:mt-6 lg:mx-12">
            {connectionMethods.map((method, index) => (
              <button
                key={method.name}
                type="button"
                role="tab"
                aria-selected={activeMethod === index}
                onClick={() => setActiveMethod(index)}
                className={`min-h-11 rounded-lg px-1 text-xs transition-colors sm:px-3 sm:text-sm ${
                  activeMethod === index
                    ? "bg-linear-to-r from-brand to-brand-dark font-semibold text-white"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {method.name}
              </button>
            ))}
          </div>

          <div className="theme-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-5 pt-7 sm:px-8 sm:pt-8 lg:px-12">
            <div className="flex flex-col gap-6 sm:gap-7">
              {connectionMethods[activeMethod].steps.map((step) => (
                <CommandStep key={step.title} {...step} />
              ))}
            </div>
          </div>

          <footer className="shrink-0 px-5 pb-4 pt-3 sm:px-8 sm:pb-5 lg:px-12">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-linear-to-r from-brand to-brand-dark px-5 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Close Quick Start
            </button>
          </footer>
        </motion.aside>
      </motion.div>
  );
}
