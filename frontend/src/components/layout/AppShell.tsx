"use client";
import { useCallback, useState } from "react";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const openMenu = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <div className="mx-auto flex max-w-[1920px] flex-col gap-3 p-3 sm:p-4 xl:p-6">
      <Header onMenuClick={openMenu} />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <Sidebar isOpen={isMobileMenuOpen} onClose={closeMenu} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
