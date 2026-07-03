"use client";

import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ModuleCardProps {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "amber" | "emerald" | "rose";
  stats: { label: string; value: string }[];
  progress?: number;
}

const accentStyles = {
  amber: {
    bg: "bg-amber-50",
    icon: "bg-amber-100 text-amber-700",
    bar: "amber" as const,
    link: "text-amber-700 hover:text-amber-800",
  },
  emerald: {
    bg: "bg-emerald-50",
    icon: "bg-emerald-100 text-emerald-700",
    bar: "emerald" as const,
    link: "text-emerald-700 hover:text-emerald-800",
  },
  rose: {
    bg: "bg-rose-50",
    icon: "bg-rose-100 text-rose-700",
    bar: "rose" as const,
    link: "text-rose-700 hover:text-rose-800",
  },
};

export function ModuleCard({
  href,
  title,
  description,
  icon: Icon,
  accent,
  stats,
  progress,
}: ModuleCardProps) {
  const styles = accentStyles[accent];

  return (
    <Card className={`${styles.bg} border-transparent`}>
      <div className="mb-4 flex items-start justify-between">
        <div className={`rounded-xl p-2.5 ${styles.icon}`}>
          <Icon className="h-5 w-5" />
        </div>
        <Link
          href={href}
          className={`flex items-center gap-1 text-sm font-medium ${styles.link}`}
        >
          Open
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{description}</p>

      {progress !== undefined && (
        <div className="mt-4">
          <ProgressBar value={progress} color={styles.bar} showLabel />
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="text-sm font-semibold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
