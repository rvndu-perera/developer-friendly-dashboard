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
        <Image
          src="/head-logo.png"
          alt="Japolic"
          width={180}
          height={48}
          priority
          className="h-10 w-auto object-contain"
        />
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
          <Image
            src="/avatar.png"
            alt="Kulani Perera"
            width={64}
            height={64}
            priority
            className="size-16 shrink-0 rounded-xl bg-neutral-200 object-cover"
          />
        </div>
      </div>
    </motion.header>
  );
}