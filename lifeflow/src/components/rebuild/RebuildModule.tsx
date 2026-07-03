"use client";

import { Camera, CheckCircle2, Circle, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useLifeData } from "@/lib/storage";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { RebuildMilestone } from "@/types";

function milestoneVariant(
  status: RebuildMilestone["status"]
): "success" | "warning" | "default" {
  if (status === "complete") return "success";
  if (status === "in_progress") return "warning";
  return "default";
}

export function RebuildModule() {
  const { data } = useLifeData();
  const project = data.rebuildProjects[0];
  const milestones = data.rebuildMilestones.filter(
    (m) => m.projectId === project?.id
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Rebuild Proof</h1>
        <p className="mt-1 text-slate-600">
          Document your renovation progress with milestones, budget tracking, and
          proof photos.
        </p>
      </header>

      {project && (
        <Card className="mb-6 border-amber-200/60 bg-gradient-to-br from-amber-50 to-white">
          <CardHeader
            title={project.name}
            subtitle={project.address}
            action={
              <Badge variant="warning">{project.phase}</Badge>
            }
          />
          <ProgressBar value={project.progress} color="amber" showLabel />
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label="Budget" value={formatCurrency(project.budget)} />
            <Stat label="Spent" value={formatCurrency(project.spent)} />
            <Stat
              label="Remaining"
              value={formatCurrency(project.budget - project.spent)}
            />
            <Stat label="Proof docs" value={String(project.proofCount)} />
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Next: <strong>{project.nextMilestone}</strong> — due{" "}
            {formatDate(project.dueDate)}
          </p>
        </Card>
      )}

      <div className="mb-6 flex gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-700"
        >
          <Camera className="h-4 w-4" />
          Upload proof photo
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Plus className="h-4 w-4" />
          Add milestone
        </button>
      </div>

      <Card>
        <CardHeader title="Milestones" subtitle="Track renovation phases" />
        <ul className="divide-y divide-slate-100">
          {milestones.map((ms) => (
            <li key={ms.id} className="flex items-start gap-3 py-4 first:pt-0">
              {ms.status === "complete" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
              )}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-slate-900">{ms.title}</p>
                  <Badge variant={milestoneVariant(ms.status)}>
                    {ms.status.replace("_", " ")}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-slate-500">{ms.notes}</p>
                <p className="mt-1 text-xs text-slate-400">
                  Due {formatDate(ms.dueDate)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
