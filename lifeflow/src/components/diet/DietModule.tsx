"use client";

import { Droplets, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useLifeData } from "@/lib/storage";
import { sumMealsToday, todayISO } from "@/lib/utils";

const mealLabels = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

export function DietModule() {
  const { data, update } = useLifeData();
  const today = todayISO();
  const todayMeals = data.meals.filter((m) => m.date === today);
  const totals = sumMealsToday(data.meals);
  const goals = data.dietGoals;

  function addWater() {
    update((prev) => ({
      ...prev,
      waterToday: Math.min(prev.waterToday + 1, prev.dietGoals.water + 4),
    }));
  }

  const macros = [
    { label: "Calories", current: totals.calories, goal: goals.calories, unit: "cal", color: "rose" as const },
    { label: "Protein", current: totals.protein, goal: goals.protein, unit: "g", color: "emerald" as const },
    { label: "Carbs", current: totals.carbs, goal: goals.carbs, unit: "g", color: "amber" as const },
    { label: "Fat", current: totals.fat, goal: goals.fat, unit: "g", color: "slate" as const },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Diet Tracker</h1>
        <p className="mt-1 text-slate-600">
          Log meals, track macros, and stay on top of your nutrition goals.
        </p>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {macros.map((macro) => (
          <Card key={macro.label}>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-sm font-medium text-slate-700">
                {macro.label}
              </span>
              <span className="text-sm text-slate-500">
                {macro.current} / {macro.goal} {macro.unit}
              </span>
            </div>
            <ProgressBar
              value={macro.current}
              max={macro.goal}
              color={macro.color}
            />
          </Card>
        ))}
      </div>

      <Card className="mb-6 border-sky-200/60 bg-sky-50/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-sky-100 p-2.5">
              <Droplets className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <p className="font-medium text-slate-900">Water intake</p>
              <p className="text-sm text-slate-500">
                {data.waterToday} of {goals.water} glasses today
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={addWater}
            className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            +1 glass
          </button>
        </div>
        <div className="mt-3">
          <ProgressBar
            value={data.waterToday}
            max={goals.water}
            color="emerald"
          />
        </div>
      </Card>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Today&apos;s meals
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
        >
          <Plus className="h-4 w-4" />
          Log meal
        </button>
      </div>

      <Card>
        {todayMeals.length === 0 ? (
          <p className="text-sm text-slate-500">No meals logged yet today.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {todayMeals.map((meal) => (
              <li key={meal.id} className="flex items-center justify-between py-3 first:pt-0">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-rose-600">
                    {mealLabels[meal.meal]}
                  </p>
                  <p className="font-medium text-slate-900">{meal.name}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-semibold text-slate-900">
                    {meal.calories} cal
                  </p>
                  <p className="text-xs text-slate-500">
                    P {meal.protein}g · C {meal.carbs}g · F {meal.fat}g
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
