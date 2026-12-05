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
      className="flex w-full flex-col rounded-3xl bg-white p-6 lg:sticky lg:top-8 lg:min-h-235 lg:w-72.5 lg:shrink-0"
    >
      <motion.div variants={stagger(0.05)} initial="hidden" animate="show" className="flex flex-col gap-12">
        {navGroups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-3 text-xl font-semibold">{group.title}</h2>
            <ul className="flex flex-col">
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