import { Beef, Calendar, CheckCircle2, Droplets, Flame, Info, Plus, Sparkles, Trash2, TrendingUp, Utensils, Wheat } from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

function NutritionTrackerSection0() {
  const [timeframe, setTimeframe] = useState<"today" | "yesterday" | "weekAvg">("today");
  const [bonusProteinAdded, setBonusProteinAdded] = useState(false);

  const statsByTimeframe = {
    today: { calories: 1890, protein: 138, carbs: 172, fat: 68, fiber: 30 },
    yesterday: { calories: 2140, protein: 154, carbs: 190, fat: 74, fiber: 34 },
    weekAvg: { calories: 2115, protein: 149, carbs: 188, fat: 72, fiber: 33 },
  };

  const base = statsByTimeframe[timeframe];
  const currentStats = {
    calories: base.calories + (bonusProteinAdded ? 90 : 0),
    protein: base.protein + (bonusProteinAdded ? 18 : 0),
    carbs: base.carbs,
    fat: base.fat,
    fiber: base.fiber,
  };
  return (
    <section className="flex flex-col gap-4 w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Daily Calorie, Macro &amp; Fiber KPI Overview
          </h2>
          <p className="text-xs text-muted-foreground">
            Real-time nutritional telemetry across your logged meals, snacks, and hydration.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
            {(["today", "yesterday", "weekAvg"] as const).map((tf) => (
              <Button
                key={tf}
                size="sm"
                variant={timeframe === tf ? "default" : "ghost"}
                className="h-7 px-3 text-xs"
                onClick={() => setTimeframe(tf)}
              >
                {tf === "today"
                  ? "Today"
                  : tf === "yesterday"
                  ? "Yesterday"
                  : "7-Day Avg"}
              </Button>
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setBonusProteinAdded((p) => !p)}
            className="text-xs h-9 gap-1.5 bg-card"
          >
            <Plus className="h-3.5 w-3.5 text-primary" />
            {bonusProteinAdded
              ? "Collagen Espresso Logged (+90 kcal, +18g P)"
              : "Quick Log +18g Protein Boost"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="border border-border bg-card shadow-sm">
          <CardContent className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Net Energy Intake
              </span>
              <div className="h-8 w-8 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Flame className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-heading font-bold text-foreground">
                {currentStats.calories}
                <span className="text-xs font-sans font-normal text-muted-foreground">
                  {" "}
                  / 2,150 kcal
                </span>
              </span>
              <Badge className="bg-primary text-primary-foreground text-xs">
                {Math.round((currentStats.calories / 2150) * 100)}%
              </Badge>
            </div>
            <Progress
              value={Math.min(100, (currentStats.calories / 2150) * 100)}
              className="h-2"
            />
            <span className="text-xs text-muted-foreground">
              {Math.max(0, 2150 - currentStats.calories)} kcal remaining for evening target
            </span>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm">
          <CardContent className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Complete Protein
              </span>
              <div className="h-8 w-8 rounded-lg bg-accent text-primary flex items-center justify-center">
                <Beef className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-heading font-bold text-foreground">
                {currentStats.protein}g
                <span className="text-xs font-sans font-normal text-muted-foreground">
                  {" "}
                  / 150g
                </span>
              </span>
              <Badge variant="secondary" className="text-xs">
                {Math.round((currentStats.protein / 150) * 100)}%
              </Badge>
            </div>
            <Progress
              value={Math.min(100, (currentStats.protein / 150) * 100)}
              className="h-2"
            />
            <span className="text-xs text-muted-foreground">
              Optimal leucine threshold hit across 3 meals
            </span>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm">
          <CardContent className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Smart Carbs &amp; Fiber
              </span>
              <div className="h-8 w-8 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <Wheat className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-heading font-bold text-foreground">
                {currentStats.carbs}g
                <span className="text-xs font-sans font-normal text-muted-foreground">
                  {" "}
                  / 195g
                </span>
              </span>
              <Badge variant="outline" className="text-xs">
                {currentStats.fiber}g / 32g Fiber
              </Badge>
            </div>
            <Progress
              value={Math.min(100, (currentStats.carbs / 195) * 100)}
              className="h-2"
            />
            <span className="text-xs text-muted-foreground">
              Low-glycemic load • Zero refined sugars logged
            </span>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card shadow-sm">
          <CardContent className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Healthy Fats &amp; Omega-3
              </span>
              <div className="h-8 w-8 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                <Droplets className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-heading font-bold text-foreground">
                {currentStats.fat}g
                <span className="text-xs font-sans font-normal text-muted-foreground">
                  {" "}
                  / 75g
                </span>
              </span>
              <Badge variant="secondary" className="text-xs">
                {Math.round((currentStats.fat / 75) * 100)}%
              </Badge>
            </div>
            <Progress
              value={Math.min(100, (currentStats.fat / 75) * 100)}
              className="h-2"
            />
            <span className="text-xs text-muted-foreground">
              Rich in extra-virgin olive oil, avocado &amp; wild salmon
            </span>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function NutritionTrackerSection1() {
  const weeklyData = [
    { day: "Mon", calories: 2120, protein: 152, carbs: 190, fat: 72 },
    { day: "Tue", calories: 2180, protein: 156, carbs: 198, fat: 74 },
    { day: "Wed", calories: 2090, protein: 148, carbs: 185, fat: 70 },
    { day: "Thu", calories: 2150, protein: 151, carbs: 194, fat: 73 },
    { day: "Fri", calories: 2210, protein: 158, carbs: 202, fat: 76 },
    { day: "Sat", calories: 2040, protein: 144, carbs: 180, fat: 69 },
    { day: "Sun", calories: 1980, protein: 142, carbs: 175, fat: 68 },
  ];

  const [selectedDay, setSelectedDay] = useState("Thu");
  const [chartMode, setChartMode] = useState("calories");
  const [tipApplied, setTipApplied] = useState(false);

  const activeDay =
    weeklyData.find((d) => d.day === selectedDay) || weeklyData[3];

  const micronutrients = [
    {
      name: "Dietary Fiber",
      current: tipApplied ? "39g" : "34g",
      target: "32g",
      pct: tipApplied ? 100 : 100,
    },
    { name: "Bioavailable Iron", current: "16mg", target: "18mg", pct: 89 },
    {
      name: "Marine & Plant Omega-3",
      current: tipApplied ? "3.4g" : "2.1g",
      target: "1.6g",
      pct: 100,
    },
    { name: "Vitamin D3", current: "18mcg", target: "20mcg", pct: 90 },
    { name: "Potassium", current: "3,400mg", target: "3,500mg", pct: 97 },
  ];
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      <Card className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <TrendingUp className="h-3.5 w-3.5" />
              7-Day Consistency: 94%
            </div>
            <CardTitle className="text-lg font-heading mt-0.5">
              Weekly Calorie &amp; Macro Distribution
            </CardTitle>
          </div>

          <Tabs value={chartMode} onValueChange={setChartMode}>
            <TabsList>
              <TabsTrigger value="calories" className="text-xs">
                Calorie Bars
              </TabsTrigger>
              <TabsTrigger value="macros" className="text-xs">
                Macro Split %
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-7 gap-2.5 items-end h-52 pt-6 pb-2 px-2 rounded-xl border border-border/60 bg-background/50">
          {weeklyData.map((d) => {
            const isSelected = activeDay.day === d.day;
            const pctHeight = Math.min(100, Math.round((d.calories / 2500) * 100));
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelectedDay(d.day)}
                className="flex flex-col items-center gap-2 h-full justify-end group"
              >
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
                  {chartMode === "calories" ? d.calories : `${d.protein}g P`}
                </span>
                <div className="w-full max-w-[42px] bg-secondary rounded-t-lg overflow-hidden flex flex-col justify-end h-36 p-0.5">
                  {chartMode === "calories" ? (
                    <div
                      style={{ height: `${pctHeight}%` }}
                      className={`w-full rounded-md transition-all ${
                        isSelected
                          ? "bg-primary"
                          : "bg-primary/65 group-hover:bg-primary/85"
                      }`}
                    />
                  ) : (
                    <div
                      style={{ height: `${pctHeight}%` }}
                      className="w-full rounded-md overflow-hidden flex flex-col"
                    >
                      <div className="bg-primary flex-1" title="Protein" />
                      <div className="bg-amber-500 flex-1" title="Carbs" />
                      <div className="bg-emerald-700 flex-1" title="Fat" />
                    </div>
                  )}
                </div>
                <span
                  className={`text-xs font-semibold ${
                    isSelected ? "text-primary underline" : "text-foreground"
                  }`}
                >
                  {d.day}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-secondary/50 p-3.5 border border-border flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary text-primary-foreground text-xs">
              {activeDay.day} Snapshot
            </Badge>
            <span className="font-semibold text-foreground">
              {activeDay.calories} kcal
            </span>
            <span className="text-muted-foreground">
              • {activeDay.protein}g Protein • {activeDay.carbs}g Carbs • {activeDay.fat}g Fat
            </span>
          </div>
          <span className="text-muted-foreground">Target Line: 2,150 kcal/day</span>
        </div>
      </Card>

      <Card className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Micronutrient Density &amp; AI Coach
            </span>
            <Badge variant="secondary" className="text-xs">
              5 Key Biomarkers
            </Badge>
          </div>
          <CardTitle className="text-lg font-heading mt-1">
            Daily Micronutrient Targets
          </CardTitle>
        </div>

        <div className="flex flex-col gap-3.5">
          {micronutrients.map((nut) => (
            <div key={nut.name} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">{nut.name}</span>
                <span className="text-muted-foreground font-medium">
                  {nut.current} / {nut.target} ({nut.pct}%)
                </span>
              </div>
              <Progress value={Math.min(100, nut.pct)} className="h-2" />
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-accent/60 p-4 border border-primary/20 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent-foreground">
            <Info className="h-4 w-4 text-primary shrink-0" />
            <span>AI Nutritionist Insight</span>
          </div>
          <p className="text-xs text-foreground leading-relaxed">
            Your protein consistency is 94% on target this week! Adding 1 tbsp chia seeds to Wednesday&apos;s breakfast closes your Omega-3 and Fiber gap.
          </p>
          <Button
            size="sm"
            variant={tipApplied ? "secondary" : "default"}
            onClick={() => setTipApplied(true)}
            className="w-full text-xs h-8 gap-1.5"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {tipApplied
              ? "Chia Seeds Added to Wednesday Breakfast (+5g Fiber)"
              : "Apply AI Chia Seed Boost to Plan"}
          </Button>
        </div>
      </Card>
    </section>
  );
}

function NutritionTrackerSection2() {
  type DiaryEntry = {
    id: string;
    slot: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };

  const [entries, setEntries] = useState<DiaryEntry[]>([
    {
      id: "d-1",
      slot: "Breakfast",
      name: "Avocado & Poached Egg Sourdough Tartine with Hemp Seeds",
      calories: 460,
      protein: 28,
      carbs: 38,
      fat: 21,
    },
    {
      id: "d-2",
      slot: "Lunch",
      name: "Mediterranean Tri-Color Quinoa & Herb Chicken Power Bowl",
      calories: 590,
      protein: 46,
      carbs: 52,
      fat: 19,
    },
    {
      id: "d-3",
      slot: "Snacks",
      name: "Greek Yogurt Pistachio & Berry Antioxidant Parfait",
      calories: 290,
      protein: 24,
      carbs: 28,
      fat: 9,
    },
  ]);

  const [slot, setSlot] = useState("Snacks");
  const [foodName, setFoodName] = useState("");
  const [caloriesInput, setCaloriesInput] = useState("");
  const [proteinInput, setProteinInput] = useState("");
  const [dinnerImported, setDinnerImported] = useState(false);

  const handleAddEntry = () => {
    if (!foodName.trim()) return;
    const cals = Number(caloriesInput) || 220;
    const prot = Number(proteinInput) || 20;
    setEntries((prev) => [
      ...prev,
      {
        id: `d-${Date.now()}`,
        slot,
        name: foodName.trim(),
        calories: cals,
        protein: prot,
        carbs: Math.round((cals - prot * 4) / 8),
        fat: Math.round((cals - prot * 4) / 18),
      },
    ]);
    setFoodName("");
    setCaloriesInput("");
    setProteinInput("");
  };

  const handleImportPlannedDinner = () => {
    if (dinnerImported) return;
    setDinnerImported(true);
    setEntries((prev) => [
      ...prev,
      {
        id: "d-dinner",
        slot: "Dinner",
        name: "Pan-Seared Wild Salmon with Charred Asparagus & Quinoa",
        calories: 610,
        protein: 48,
        carbs: 44,
        fat: 23,
      },
    ]);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <section className="w-full">
      <Card className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <Utensils className="h-3.5 w-3.5" />
              Interactive Food Diary
            </div>
            <CardTitle className="text-xl font-heading mt-0.5">
              Today&apos;s Meal-by-Meal Nutrition Log
            </CardTitle>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleImportPlannedDinner}
            disabled={dinnerImported}
            className="text-xs h-9 gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {dinnerImported
              ? "Planned Dinner Imported"
              : "Import Tonight's Planned Salmon Dinner"}
          </Button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddEntry();
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 rounded-xl border border-border bg-background/60 p-3.5"
        >
          <div className="lg:col-span-2">
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-card px-3 text-xs font-medium text-foreground"
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Snacks">Snacks</option>
            </select>
          </div>
          <div className="lg:col-span-4">
            <Input
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              placeholder="Food or recipe name (e.g. Matcha Whey Latte)..."
              className="h-9 text-xs bg-card"
            />
          </div>
          <div className="lg:col-span-2">
            <Input
              type="number"
              value={caloriesInput}
              onChange={(e) => setCaloriesInput(e.target.value)}
              placeholder="Calories (kcal)"
              className="h-9 text-xs bg-card"
            />
          </div>
          <div className="lg:col-span-2">
            <Input
              type="number"
              value={proteinInput}
              onChange={(e) => setProteinInput(e.target.value)}
              placeholder="Protein (g)"
              className="h-9 text-xs bg-card"
            />
          </div>
          <div className="lg:col-span-2">
            <Button type="submit" size="sm" className="w-full h-9 text-xs gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Log Entry
            </Button>
          </div>
        </form>

        <div className="overflow-x-auto rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/50">
                <TableHead className="text-xs font-semibold">Meal Slot</TableHead>
                <TableHead className="text-xs font-semibold">Logged Food Item</TableHead>
                <TableHead className="text-xs font-semibold text-right">Calories</TableHead>
                <TableHead className="text-xs font-semibold text-right">Protein</TableHead>
                <TableHead className="text-xs font-semibold text-right">Carbs</TableHead>
                <TableHead className="text-xs font-semibold text-right">Fat</TableHead>
                <TableHead className="text-xs font-semibold text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {row.slot}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-sm text-foreground">
                    {row.name}
                  </TableCell>
                  <TableCell className="text-right text-xs font-semibold text-foreground">
                    {row.calories} kcal
                  </TableCell>
                  <TableCell className="text-right text-xs font-semibold text-primary">
                    {row.protein}g
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    {row.carbs}g
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    {row.fat}g
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteEntry(row.id)}
                      aria-label="Remove entry"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </section>
  );
}

export default function NutritionTracker() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-6 lg:gap-8 w-full min-w-0">
        <NutritionTrackerSection0 />
        <NutritionTrackerSection1 />
        <NutritionTrackerSection2 />
      </div>
    </div>
  );
}
