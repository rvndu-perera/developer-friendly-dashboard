"use client";
import { cn } from "@/lib/utils";
import Card from "@/components/ui/Card";

type Props = { title: string; badge: string; dot?: boolean; children: React.ReactNode; className?: string };

export default function StatCard({ title, badge, dot, children, className }: Props) {
  return (
    <Card className={cn("flex min-h-48 flex-col gap-2.5 rounded-2xl px-4 pb-4 pt-4 sm:px-5", className)} whileHover={{ y: -4 }}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="max-w-[12ch] text-sm font-semibold leading-tight sm:text-base">{title}</h3>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-success-soft px-2 py-1 text-[11px] font-medium text-success sm:text-xs">
          {dot && <span className="size-1.5 rounded-full bg-green-600" />}
          {badge}
        </span>
      </div>
      {children}
    </Card>
  );
}