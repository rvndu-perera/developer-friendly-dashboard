"use client";
import { cn } from "@/lib/utils";
import Card from "@/components/ui/Card";

type Props = { title: string; badge: string; dot?: boolean; children: React.ReactNode; className?: string };

export default function StatCard({ title, badge, dot, children, className }: Props) {
  return (
    <Card className={cn("flex min-h-60.5 flex-col gap-3 px-5 pb-5 pt-5", className)} whileHover={{ y: -4 }}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="max-w-[10ch] text-[17px] font-semibold leading-tight">{title}</h3>
        <span className="flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1.5 text-sm font-medium text-success">
          {dot && <span className="size-2 rounded-full bg-green-600" />}
          {badge}
        </span>
      </div>
      {children}
    </Card>
  );
}