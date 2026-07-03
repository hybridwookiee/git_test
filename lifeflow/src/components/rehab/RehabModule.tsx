"use client";

import { CheckCircle2, Circle, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useLifeData } from "@/lib/storage";
import { formatDate, todayISO } from "@/lib/utils";

export function RehabModule() {
  const { data, update } = useLifeData();
  const today = todayISO();
  const todaySessions = data.rehabSessions.filter((s) => s.date === today);

  function toggleSession(id: string) {
    update((prev) => ({
      ...prev,
      rehabSessions: prev.rehabSessions.map((s) =>
        s.id === id ? { ...s, completed: !s.completed } : s
      ),
    }));
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Rehab Tracker</h1>
        <p className="mt-1 text-slate-600">
          Log physical therapy exercises, track pain levels, and monitor recovery
          goals.
        </p>
      </header>

      <div className="mb-6 grid gap-5 sm:grid-cols-2">
        {data.rehabGoals.map((goal) => (
          <Card key={goal.id} className="border-emerald-200/60 bg-emerald-50/50">
            <CardHeader title={goal.title} subtitle={`Target: ${goal.target}`} />
            <ProgressBar value={goal.progress} color="emerald" showLabel />
            <p className="mt-2 text-xs text-slate-500">
              Due {formatDate(goal.dueDate)}
            </p>
          </Card>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Today&apos;s exercises
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Log exercise
        </button>
      </div>

      <Card>
        <ul className="divide-y divide-slate-100">
          {todaySessions.map((session) => (
            <li key={session.id} className="py-4 first:pt-0">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => toggleSession(session.id)}
                  className="mt-0.5 shrink-0"
                  aria-label={
                    session.completed
                      ? "Mark incomplete"
                      : "Mark complete"
                  }
                >
                  {session.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 hover:text-emerald-400" />
                  )}
                </button>
                <div className="flex-1">
                  <p
                    className={`font-medium ${session.completed ? "text-slate-500 line-through" : "text-slate-900"}`}
                  >
                    {session.exercise}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {session.sets} sets × {session.reps} reps
                  </p>
                  <div className="mt-2 flex gap-4 text-xs text-slate-500">
                    <span>Pain before: {session.painBefore}/10</span>
                    <span>Pain after: {session.painAfter}/10</span>
                  </div>
                  {session.notes && (
                    <p className="mt-1 text-xs text-slate-400">
                      {session.notes}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
