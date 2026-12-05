"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

type Props = { page: number; pages: number; showing: number; total: number; onChange: (p: number) => void };

export default function Pagination({ page, pages, showing, total, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-50 px-7 py-4">
      <div className="flex items-center gap-3 text-[15px]">
        <span className="text-neutral-500">Showing {showing} of {total} provisioned volumes</span>
        <span className="h-6 w-px bg-neutral-300" />
        <span className="font-medium text-brand">All POSIX drivers healthy</span>
      </div>
      <div className="flex items-center gap-8">
        <Button variant="ghost" disabled={page === 1} onClick={() => onChange(page - 1)} className="px-6 disabled:opacity-40">
          <ArrowLeft className="size-4" /> Previous
        </Button>
        <span className="text-neutral-500">page {page} out of {pages}</span>
        <Button disabled={page === pages} onClick={() => onChange(page + 1)} className="px-8 py-2.5 disabled:opacity-40">
          Next <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}