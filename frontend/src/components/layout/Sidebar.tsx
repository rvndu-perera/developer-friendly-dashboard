"use client";
import { motion } from "framer-motion";
import { LogOut, User } from "lucide-react";
import { navGroups } from "@/data/nav";
import { stagger } from "@/lib/motion";
import Button from "@/components/ui/Button";
import SidebarItem from "./SidebarItem";

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex w-full flex-col rounded-2xl bg-white p-3 sm:p-4 lg:sticky lg:top-6 lg:w-60 lg:shrink-0 lg:rounded-3xl lg:p-5"
    >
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
    </motion.aside>
  );
}