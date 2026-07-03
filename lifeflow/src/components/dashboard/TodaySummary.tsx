"use client";

import { Hammer, HeartPulse, Salad, Droplets } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { useLifeData } from "@/lib/storage";
import { formatCurrency, sumMealsToday } from "@/lib/utils";

export function TodaySummary() {
  const { data, loaded } = useLifeData();

  if (!loaded) return null;

  const project = data.rebuildProjects[0];
  const rehabToday = data.rehabSessions.filter(
    (s) => s.date === new Date().toISOString().split("T")[0]
  );
  const rehabDone = rehabToday.filter((s) => s.completed).length;
  const mealTotals = sumMealsToday(data.meals);

  const items = [
    {
      icon: Hammer,
      label: "Rebuild",
      value: project ? `${project.progress}% complete` : "No active project",
      color: "text-amber-600",
    },
    {
      icon: HeartPulse,
      label: "Rehab",
      value: `${rehabDone}/${rehabToday.length} exercises done`,
      color: "text-emerald-600",
    },
    {
      icon: Salad,
      label: "Nutrition",
      value: `${mealTotals.calories} / ${data.dietGoals.calories} cal`,
      color: "text-rose-600",
    },
    {
      icon: Droplets,
      label: "Hydration",
      value: `${data.waterToday} / ${data.dietGoals.water} glasses`,
      color: "text-sky-600",
    },
  ];

  return (
    <Card>
      <CardHeader
        title="Today's snapshot"
        subtitle={new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3"
          >
            <Icon className={`h-5 w-5 shrink-0 ${color}`} />
            <div>
              <p className="text-xs text-slate-500">{label}</p>
              <p className="text-sm font-medium text-slate-900">{value}</p>
            </div>
          </div>
        ))}
      </div>
      {project && (
        <p className="mt-4 text-xs text-slate-500">
          Budget: {formatCurrency(project.spent)} of{" "}
          {formatCurrency(project.budget)} spent on {project.name}
        </p>
      )}
    </Card>
  );
}
