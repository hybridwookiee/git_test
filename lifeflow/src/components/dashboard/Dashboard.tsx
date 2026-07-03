"use client";

import { Hammer, HeartPulse, Salad } from "lucide-react";
import { ModuleCard } from "./ModuleCard";
import { TodaySummary } from "./TodaySummary";
import { useLifeData } from "@/lib/storage";
import { formatCurrency, sumMealsToday } from "@/lib/utils";

export function Dashboard() {
  const { data, loaded } = useLifeData();

  if (!loaded) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-slate-500">Loading your life dashboard...</p>
      </div>
    );
  }

  const project = data.rebuildProjects[0];
  const rehabToday = data.rehabSessions.filter(
    (s) => s.date === new Date().toISOString().split("T")[0]
  );
  const rehabDone = rehabToday.filter((s) => s.completed).length;
  const mealTotals = sumMealsToday(data.meals);
  const avgRehabProgress =
    data.rehabGoals.length > 0
      ? Math.round(
          data.rehabGoals.reduce((sum, g) => sum + g.progress, 0) /
            data.rehabGoals.length
        )
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Good {getGreeting()}, welcome back
        </h1>
        <p className="mt-2 text-slate-600">
          Your rebuild, rehabilitation, and nutrition — all in one place.
        </p>
      </header>

      <div className="mb-8">
        <TodaySummary />
      </div>

      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
        Your modules
      </h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ModuleCard
          href="/rebuild"
          title="Rebuild Proof"
          description="Track renovation milestones, budget, and proof documentation."
          icon={Hammer}
          accent="amber"
          progress={project?.progress}
          stats={[
            { label: "Active project", value: project?.name ?? "—" },
            { label: "Proof photos", value: String(project?.proofCount ?? 0) },
            {
              label: "Next milestone",
              value: project?.nextMilestone ?? "—",
            },
            {
              label: "Budget remaining",
              value: project
                ? formatCurrency(project.budget - project.spent)
                : "—",
            },
          ]}
        />
        <ModuleCard
          href="/rehab"
          title="Rehab Tracker"
          description="Log exercises, pain levels, and recovery goals."
          icon={HeartPulse}
          accent="emerald"
          progress={avgRehabProgress}
          stats={[
            {
              label: "Today's exercises",
              value: `${rehabDone}/${rehabToday.length}`,
            },
            {
              label: "Active goals",
              value: String(data.rehabGoals.length),
            },
            {
              label: "Top goal",
              value: data.rehabGoals[0]?.title ?? "—",
            },
            {
              label: "Goal progress",
              value: `${data.rehabGoals[0]?.progress ?? 0}%`,
            },
          ]}
        />
        <ModuleCard
          href="/diet"
          title="Diet Tracker"
          description="Log meals, track macros, and hit your nutrition targets."
          icon={Salad}
          accent="rose"
          progress={Math.round(
            (mealTotals.calories / data.dietGoals.calories) * 100
          )}
          stats={[
            {
              label: "Calories today",
              value: `${mealTotals.calories} cal`,
            },
            { label: "Protein", value: `${mealTotals.protein}g` },
            { label: "Meals logged", value: String(data.meals.length) },
            {
              label: "Water",
              value: `${data.waterToday}/${data.dietGoals.water} glasses`,
            },
          ]}
        />
      </div>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}
