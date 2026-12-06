"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

type Props = { page: number; pages: number; showing: number; total: number; onChange: (p: number) => void };

export default function Pagination({ page, pages, showing, total, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-50 px-4 py-3 sm:px-5">
      <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <span className="text-neutral-500">Showing {showing} of {total} provisioned volumes</span>
        <span className="hidden h-5 w-px bg-neutral-300 sm:block" />
        <span className="font-medium text-brand">All POSIX drivers healthy</span>
      </div>
      <div className="flex w-full items-center justify-center gap-3 sm:w-auto sm:justify-end sm:gap-5">
        <Button variant="ghost" disabled={page === 1} onClick={() => onChange(page - 1)} className="px-3 py-2 disabled:opacity-40">
          <ArrowLeft className="size-4" /> Previous
        </Button>
        <span className="whitespace-nowrap text-xs text-neutral-500 sm:text-sm">page {page} out of {pages}</span>
        <Button disabled={page === pages} onClick={() => onChange(page + 1)} className="px-4 py-2 disabled:opacity-40">
          Next <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}