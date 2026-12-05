"use client";
import { motion } from "framer-motion";
import { Bell, Search } from "lucide-react";
import Image from "next/image";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between rounded-3xl bg-white px-6 py-3 lg:px-12"
    >
      <div className="flex items-center gap-1">
        <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden>
          <path d="M2 4h24L14 18v10l-6 4V18L2 4Z" fill="#ff4d0d" />
        </svg>
        <span className="text-3xl font-medium tracking-tight text-neutral-900">apolic</span>
      </div>

      <div className="flex items-center gap-4">
        <label className="hidden w-102.5 items-center gap-3 rounded-xl bg-neutral-100 px-4 py-3.5 md:flex">
          <Search className="size-5 text-neutral-400" />
          <input
            placeholder="Search volumes, nodes, indexes..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
          />
        </label>
        <button className="flex size-14 items-center justify-center rounded-xl bg-neutral-100">
          <Bell className="size-5 text-neutral-700" />
        </button>
        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="text-sm font-semibold">Kulani Perera</p>
            <p className="text-xs text-brand">Free Account</p>
          </div>
          {/* put your avatar at /public/avatar.png */}
          <Image src="/avatar.png" alt="Kulani Perera" width={64} height={64} className="size-16 rounded-xl bg-neutral-200 object-cover" />
        </div>
      </div>
    </motion.header>
  );
}