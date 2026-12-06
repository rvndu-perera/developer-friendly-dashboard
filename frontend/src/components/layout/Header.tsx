"use client";
import { motion } from "framer-motion";
import { Bell, Menu, Search } from "lucide-react";
import Image from "next/image";

export default function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 sm:px-5 lg:rounded-3xl lg:px-7"
    >
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 transition-colors hover:bg-neutral-200 lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <Image
          src="/head-logo.png"
          alt="Japolic"
          width={150}
          height={40}
          priority
          className="h-8 w-auto object-contain sm:h-9"
        />
      </div>

      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <label className="hidden w-64 items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5 lg:flex xl:w-80">
          <Search className="size-4 shrink-0 text-neutral-400" />
          <input
            placeholder="Search volumes, nodes, indexes..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
          />
        </label>
        <button aria-label="Notifications" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 sm:size-11">
          <Bell className="size-4 text-neutral-700" />
        </button>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden text-right leading-tight sm:block">
            <p className="text-sm font-semibold">Kulani Perera</p>
            <p className="text-xs text-brand">Free Account</p>
          </div>
          <Image
            src="/avatar.png"
            alt="Kulani Perera"
            width={48}
            height={48}
            priority
            className="size-10 shrink-0 rounded-lg bg-neutral-200 object-cover sm:size-12"
          />
        </div>
      </div>
    </motion.header>
  );
}