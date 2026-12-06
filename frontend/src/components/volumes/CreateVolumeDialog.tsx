"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, X } from "lucide-react";

const availabilityZones = ["us-east-1a", "us-east-1b", "us-east-1c"];

export default function CreateVolumeDialog({ onClose }: { onClose: () => void }) {
  const [volumeId, setVolumeId] = useState("");
  const [quota, setQuota] = useState("20");
  const [availabilityZone, setAvailabilityZone] = useState("");
  const [isZoneMenuOpen, setIsZoneMenuOpen] = useState(false);
  const [activeZoneIndex, setActiveZoneIndex] = useState(0);
  const [archivingEnabled, setArchivingEnabled] = useState(true);
  const zonePickerRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!isZoneMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (event.target instanceof Node && !zonePickerRef.current?.contains(event.target)) {
        setIsZoneMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isZoneMenuOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onClose();
  };

  const openZoneMenu = () => {
    const selectedIndex = availabilityZones.indexOf(availabilityZone);
    setActiveZoneIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsZoneMenuOpen(true);
  };

  const handleZoneKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveZoneIndex((index) => {
        if (!isZoneMenuOpen) {
          const selectedIndex = availabilityZones.indexOf(availabilityZone);
          return selectedIndex >= 0 ? selectedIndex : direction > 0 ? 0 : availabilityZones.length - 1;
        }
        return (index + direction + availabilityZones.length) % availabilityZones.length;
      });
      setIsZoneMenuOpen(true);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (isZoneMenuOpen) {
        setAvailabilityZone(availabilityZones[activeZoneIndex]);
        setIsZoneMenuOpen(false);
      } else {
        openZoneMenu();
      }
    } else if (event.key === "Escape") {
      event.stopPropagation();
      setIsZoneMenuOpen(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-black/35 p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-volume-title"
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="theme-scrollbar max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl sm:p-8 lg:p-9"
      >
        <header className="mb-7 flex items-center justify-between gap-4 sm:mb-9">
          <h2 id="create-volume-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Create Distributed Volume
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close create volume dialog"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500 transition-colors hover:bg-neutral-200 sm:size-14"
          >
            <X className="size-5" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
          <div>
            <label htmlFor="volume-id" className="mb-3 block px-3 text-sm font-semibold text-neutral-600 sm:text-base">
              Volume Identifier
            </label>
            <input
              id="volume-id"
              value={volumeId}
              onChange={(event) => setVolumeId(event.target.value)}
              placeholder="e.g. vol-analytics-parquet-v2"
              className="h-14 w-full rounded-xl bg-neutral-100 px-5 text-sm outline-none transition-shadow placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-brand sm:h-17.5 sm:px-8 sm:text-base"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:gap-8">
            <div>
              <label htmlFor="volume-quota" className="mb-3 block px-3 text-sm font-semibold text-neutral-600 sm:text-base">
                Provisioned NVMe Quota
              </label>
              <div className="flex h-14 items-center rounded-xl bg-neutral-100 px-5 sm:h-17.5 sm:px-8">
                <input
                  id="volume-quota"
                  type="number"
                  min="1"
                  value={quota}
                  onChange={(event) => setQuota(event.target.value)}
                  aria-label="Provisioned NVMe quota in TiB"
                  className="w-full bg-transparent text-sm outline-none sm:text-base"
                />
                <span className="text-sm text-neutral-500 sm:text-base">TiB</span>
              </div>
            </div>

            <div>
              <label htmlFor="availability-zone" className="mb-3 block px-3 text-sm font-semibold text-neutral-600 sm:text-base">
                Target Availability Zone
              </label>
              <div ref={zonePickerRef} className="relative">
                <button
                  type="button"
                  id="availability-zone"
                  role="combobox"
                  aria-label="Target Availability Zone"
                  aria-expanded={isZoneMenuOpen}
                  aria-controls="availability-zone-options"
                  aria-haspopup="listbox"
                  aria-activedescendant={isZoneMenuOpen ? `availability-zone-option-${activeZoneIndex}` : undefined}
                  onClick={() => (isZoneMenuOpen ? setIsZoneMenuOpen(false) : openZoneMenu())}
                  onKeyDown={handleZoneKeyDown}
                  className="flex h-14 w-full items-center justify-between rounded-xl bg-neutral-100 px-5 text-left text-sm text-neutral-600 outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-brand sm:h-17.5 sm:px-8 sm:text-base"
                >
                  <span className={availabilityZone ? "text-neutral-700" : "text-neutral-400"}>
                    {availabilityZone || "Select an availability zone"}
                  </span>
                  <ChevronDown className={`size-5 shrink-0 text-neutral-500 transition-transform ${isZoneMenuOpen ? "rotate-180" : ""}`} />
                </button>
                {isZoneMenuOpen && (
                  <div
                    id="availability-zone-options"
                    role="listbox"
                    aria-label="Availability zones"
                    className="theme-scrollbar absolute inset-x-0 top-full z-20 mt-2 max-h-48 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg"
                  >
                    {availabilityZones.map((zone, index) => {
                      const isSelected = zone === availabilityZone;
                      const isActive = index === activeZoneIndex;

                      return (
                        <div
                          key={zone}
                          id={`availability-zone-option-${index}`}
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setActiveZoneIndex(index)}
                          onClick={() => {
                            setAvailabilityZone(zone);
                            setIsZoneMenuOpen(false);
                          }}
                          className={`flex cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-sm transition-colors sm:text-base ${
                            isSelected || isActive
                              ? "bg-brand-soft text-brand"
                              : "text-neutral-700 hover:bg-neutral-100"
                          }`}
                        >
                          {zone}
                          {isSelected && <Check className="size-4" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-success/50 bg-success-soft p-4 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-7">
            <div>
              <h3 className="font-semibold text-green-900">Transparent S3 Lifecycle Archiving</h3>
              <p className="mt-1 max-w-3xl text-sm leading-snug text-green-800/80">
                Cold chunks are auto-evicted to Amazon S3 Glacier Deep Archive after 14 days of inactivity,
                keeping local PCIe SSD NVMe cache hot.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={archivingEnabled}
              onClick={() => setArchivingEnabled((enabled) => !enabled)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                archivingEnabled
                  ? "bg-green-400/70 text-green-900"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {archivingEnabled ? "Enabled" : "Disabled"}
            </button>
          </div>

          <footer className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-end sm:gap-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-5 py-3 text-sm font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 sm:px-7"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-linear-to-r from-brand to-brand-dark px-10 py-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:min-w-64 sm:py-5 sm:text-base"
            >
              Create
            </button>
          </footer>
        </form>
      </motion.section>
    </motion.div>
  );
}
