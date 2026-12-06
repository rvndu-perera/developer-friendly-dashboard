"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, User, X } from "lucide-react";
import { navGroups } from "@/data/nav";
import { stagger } from "@/lib/motion";
import Button from "@/components/ui/Button";
import SidebarItem from "./SidebarItem";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <>
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <span className="text-sm font-semibold text-neutral-900">Menu</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex size-9 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 transition-colors hover:bg-neutral-200"
        >
          <X className="size-4" />
        </button>
      </div>

      <motion.div variants={stagger(0.05)} initial="hidden" animate="show" className="flex flex-col gap-5 lg:gap-7">
        {navGroups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-1.5 text-xs font-semibold text-neutral-500 lg:mb-2 lg:text-sm">{group.title}</h2>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <SidebarItem key={item.label} {...item} />
              ))}
            </ul>
          </div>
        ))}
      </motion.div>

      <div className="mt-auto flex flex-col gap-3 pt-10">
        <Button variant="secondary" className="w-full">
          <User className="size-5" fill="currentColor" /> View Profile
        </Button>
        <Button variant="danger" className="w-full">
          <LogOut className="size-5" /> Log out
        </Button>
      </div>
    </>
  );
}

export default function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <motion.aside
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden flex-col rounded-3xl bg-white p-5 lg:sticky lg:top-6 lg:flex lg:w-60 lg:shrink-0"
      >
        <SidebarContent />
      </motion.aside>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col overflow-y-auto bg-white p-4 shadow-xl sm:p-5"
            >
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}