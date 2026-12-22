import MacroBadgeGroup from "../components/MacroBadgeGroup";
import { ArrowRightLeft, Beef, Calendar, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock, Flame, GripVertical, Lock, Pin, RefreshCw, ShoppingBasket, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/ui/tooltip";

function WeeklyMealPlanSection0() {
  const navigate = useNavigate();
  const weeks = [
    "May 5 – May 11",
    "May 12 – May 18",
    "May 19 – May 25",
    "May 26 – Jun 1",
  ];
  const [weekIndex, setWeekIndex] = useState(1);
  const [dietPreset, setDietPreset] = useState("Balanced Mediterranean");
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [grocerySynced, setGrocerySynced] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const handleRegenerateUnlocked = () => {
    setIsRegenerating(true);
    window.setTimeout(() => {
      setIsRegenerating(false);
      setStatusNote(
        `AI refreshed all unlocked slots for ${weeks[weekIndex]} using ${dietPreset} macros while keeping your 5 pinned favorites untouched.`
      );
    }, 450);
  };

  const handleSyncGrocery = () => {
    setGrocerySynced(true);
    setStatusNote(
      `Consolidated 38 ingredients from ${weeks[weekIndex]} (${dietPreset}) into your Smart Grocery List.`
    );
    window.setTimeout(() => setGrocerySynced(false), 3000);
  };
  return (
    <section className="flex flex-col gap-3 w-full">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setWeekIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous week"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 px-2.5 text-sm font-semibold text-foreground whitespace-nowrap">
              <Calendar className="h-4 w-4 text-primary" />
              <span>{weeks[weekIndex]}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setWeekIndex((i) => Math.min(weeks.length - 1, i + 1))}
              aria-label="Next week"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Select value={dietPreset} onValueChange={setDietPreset}>
            <SelectTrigger className="w-[220px] h-9 text-xs font-medium bg-background">
              <SelectValue placeholder="Select dietary preset" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Balanced Mediterranean">Balanced Mediterranean</SelectItem>
              <SelectItem value="High-Protein Lean">High-Protein Lean</SelectItem>
              <SelectItem value="Plant-Forward">Plant-Forward</SelectItem>
              <SelectItem value="Low-Carb Keto">Low-Carb Keto</SelectItem>
            </SelectContent>
          </Select>

          <Badge variant="secondary" className="gap-1.5 text-xs py-1 px-2.5">
            <Lock className="h-3 w-3 text-primary" />5 Pinned Meals Protected
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="default"
            size="sm"
            onClick={handleRegenerateUnlocked}
            disabled={isRegenerating}
            className="gap-1.5 text-xs h-9"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {isRegenerating ? "Generating Unlocked Slots..." : "Regenerate Unlocked Meals"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSyncGrocery}
            className="gap-1.5 text-xs h-9"
          >
            <ShoppingBasket className="h-3.5 w-3.5 text-primary" />
            {grocerySynced ? "Synced 38 Items!" : "Sync to Grocery List"}
          </Button>
        </div>
      </div>

      {statusNote && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-foreground border border-primary/20">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
            {statusNote}
          </span>
          <button
            type="button"
            onClick={() => navigate("/grocery-list")}
            className="underline font-semibold hover:opacity-80"
          >
            View Grocery List →
          </button>
        </div>
      )}
    </section>
  );
}

function WeeklyMealPlanSection1() {
  type CalendarSlot = {
    mealType: string;
    title: string;
    calories: number;
    protein: number;
    pinned: boolean;
    image: string;
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const images = [
    "/images/ui-prototype/8577854.jpg",
    "/images/ui-prototype/8577854.jpg",
    "/images/ui-prototype/8577854.jpg",
    "/images/ui-prototype/8577854.jpg",
  ];

  const initialSchedule: Record<string, CalendarSlot[]> = {
    Mon: [
      { mealType: "Breakfast", title: "Greek Yogurt & Chia Berry Parfait", calories: 420, protein: 32, pinned: true, image: images[0] },
      { mealType: "Lunch", title: "Herb Grilled Chicken & Farro Bowl", calories: 580, protein: 46, pinned: false, image: images[1] },
      { mealType: "Dinner", title: "Tuscan Chickpea & Pesto Whole-Wheat Pasta", calories: 640, protein: 38, pinned: true, image: images[2] },
      { mealType: "Snack", title: "Roasted Edamame & Matcha Shake", calories: 260, protein: 22, pinned: false, image: images[3] },
    ],
    Tue: [
      { mealType: "Breakfast", title: "Smoked Salmon & Avocado Sourdough", calories: 460, protein: 30, pinned: false, image: images[2] },
      { mealType: "Lunch", title: "Mediterranean Tuna & White Bean Salad", calories: 540, protein: 44, pinned: false, image: images[3] },
      { mealType: "Dinner", title: "Lemon-Oregano Chicken Skewers & Quinoa", calories: 610, protein: 50, pinned: true, image: images[1] },
      { mealType: "Snack", title: "Cottage Cheese & Pistachio Bowl", calories: 250, protein: 24, pinned: false, image: images[0] },
    ],
    Wed: [
      { mealType: "Breakfast", title: "Spinach, Feta & Egg White Frittata", calories: 410, protein: 34, pinned: false, image: images[1] },
      { mealType: "Lunch", title: "Turkey & Avocado Lentil Harvest Wrap", calories: 560, protein: 42, pinned: false, image: images[0] },
      { mealType: "Dinner", title: "Garlic Shrimp & Zucchini Ribbon Pasta", calories: 590, protein: 46, pinned: false, image: images[2] },
      { mealType: "Snack", title: "Dark Chocolate Almond Protein Bites", calories: 270, protein: 18, pinned: false, image: images[3] },
    ],
    Thu: [
      { mealType: "Breakfast", title: "Overnight Protein Oats with Walnuts", calories: 440, protein: 31, pinned: true, image: images[3] },
      { mealType: "Lunch", title: "Shawarma Chicken & Tahini Greens Bowl", calories: 590, protein: 48, pinned: false, image: images[1] },
      { mealType: "Dinner", title: "Pan-Seared Wild Cod & Roasted Fingerlings", calories: 570, protein: 45, pinned: false, image: images[0] },
      { mealType: "Snack", title: "Kefir Berry Smoothie & Hemp Hearts", calories: 240, protein: 20, pinned: false, image: images[2] },
    ],
    Fri: [
      { mealType: "Breakfast", title: "Ricotta Berry Protein Pancakes", calories: 470, protein: 33, pinned: false, image: images[0] },
      { mealType: "Lunch", title: "Crispy Tofu & Sesame Noodle Salad", calories: 550, protein: 36, pinned: false, image: images[2] },
      { mealType: "Dinner", title: "Grilled Flank Steak & Chimichurri Farro", calories: 650, protein: 52, pinned: true, image: images[3] },
      { mealType: "Snack", title: "Sea-Salt Lupini Beans & Olives", calories: 230, protein: 21, pinned: false, image: images[1] },
    ],
    Sat: [
      { mealType: "Breakfast", title: "Shakshuka with Poached Pasture Eggs", calories: 450, protein: 29, pinned: false, image: images[1] },
      { mealType: "Lunch", title: "Wild Salmon Poke & Edamame Rice Bowl", calories: 610, protein: 44, pinned: false, image: images[3] },
      { mealType: "Dinner", title: "Braised Rosemary Chicken & Polenta", calories: 620, protein: 47, pinned: false, image: images[0] },
      { mealType: "Snack", title: "Strained Greek Yogurt & Fig Compote", calories: 260, protein: 22, pinned: false, image: images[2] },
    ],
    Sun: [
      { mealType: "Breakfast", title: "Smashed Avocado & Soft Egg Tartine", calories: 445, protein: 28, pinned: false, image: images[2] },
      { mealType: "Lunch", title: "Roasted Vegetable & Halloumi Grain Bowl", calories: 575, protein: 37, pinned: false, image: images[0] },
      { mealType: "Dinner", title: "Herb-Crusted Halibut & Lemon Orzo", calories: 605, protein: 48, pinned: false, image: images[1] },
      { mealType: "Snack", title: "Chia Pudding with Toasted Coconut", calories: 255, protein: 19, pinned: false, image: images[3] },
    ],
  };

  const altTitles = [
    "Za'atar Chicken & Crispy Chickpea Bowl",
    "Miso-Glazed Salmon with Bok Choy",
    "High-Protein Lentil Bolognese Penne",
    "Harissa Shrimp & Quinoa Tabouli",
  ];

  const [schedule, setSchedule] = useState<Record<string, CalendarSlot[]>>(initialSchedule);
  const [draggedSlot, setDraggedSlot] = useState<{ day: string; slotIdx: number } | null>(null);
  const [selectedSource, setSelectedSource] = useState<{ day: string; slotIdx: number } | null>(null);

  const swapTwoSlots = (
    dayA: string,
    idxA: number,
    dayB: string,
    idxB: number
  ) => {
    if (dayA === dayB && idxA === idxB) return;
    setSchedule((prev) => {
      const next = { ...prev };
      const listA = [...next[dayA]];
      const listB = dayA === dayB ? listA : [...next[dayB]];

      const itemA = { ...listA[idxA] };
      const itemB = { ...listB[idxB] };

      const mealTypeA = itemA.mealType;
      const mealTypeB = itemB.mealType;

      listA[idxA] = { ...itemB, mealType: mealTypeA };
      listB[idxB] = { ...itemA, mealType: mealTypeB };

      next[dayA] = listA;
      if (dayA !== dayB) {
        next[dayB] = listB;
      }
      return next;
    });
  };

  const handleDrop = (targetDay: string, targetIdx: number) => {
    if (!draggedSlot) return;
    swapTwoSlots(draggedSlot.day, draggedSlot.slotIdx, targetDay, targetIdx);
    setDraggedSlot(null);
  };

  const handleClickSwapSlot = (day: string, slotIdx: number) => {
    if (!selectedSource) {
      setSelectedSource({ day, slotIdx });
    } else {
      swapTwoSlots(selectedSource.day, selectedSource.slotIdx, day, slotIdx);
      setSelectedSource(null);
    }
  };

  const handleTogglePin = (day: string, slotIdx: number) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: prev[day].map((s, idx) =>
        idx === slotIdx ? { ...s, pinned: !s.pinned } : s
      ),
    }));
  };

  const handleCycleSingleMeal = (day: string, slotIdx: number) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: prev[day].map((s, idx) => {
        if (idx !== slotIdx) return s;
        const randomTitle =
          altTitles[(day.length + slotIdx + s.title.length) % altTitles.length];
        return {
          ...s,
          title: randomTitle,
          calories: s.calories + 15,
          protein: s.protein + 2,
        };
      }),
    }));
  };
  return (
    <section className="flex flex-col gap-4 w-full">
      <TooltipProvider>
        <Tabs defaultValue="week" className="w-full">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground">
                Interactive 7-Day Meal Calendar
              </h2>
              <p className="text-xs text-muted-foreground">
                Drag and drop any meal card onto another day, or click &quot;Select to Swap&quot; on two slots to exchange them.
              </p>
            </div>
            <TabsList>
              <TabsTrigger value="week" className="text-xs">
                7-Day Board View
              </TabsTrigger>
              <TabsTrigger value="focus" className="text-xs">
                Daily Macro Breakdown
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="week" className="m-0">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-3">
              {days.map((day) => {
                const daySlots = schedule[day] || [];
                const dayCalories = daySlots.reduce((s, m) => s + m.calories, 0);
                const dayProtein = daySlots.reduce((s, m) => s + m.protein, 0);

                return (
                  <div
                    key={day}
                    className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card/60 p-3"
                  >
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <div>
                        <span className="font-heading font-bold text-sm text-foreground">
                          {day}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {dayCalories} kcal • {dayProtein}g P
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        4 Meals
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {daySlots.map((slotItem, slotIdx) => {
                        const isSelectedForSwap =
                          selectedSource?.day === day &&
                          selectedSource?.slotIdx === slotIdx;

                        return (
                          <div
                            key={`${day}-${slotItem.mealType}`}
                            draggable
                            onDragStart={() =>
                              setDraggedSlot({ day, slotIdx })
                            }
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => handleDrop(day, slotIdx)}
                            className={`group relative rounded-xl border p-2.5 transition-all cursor-grab active:cursor-grabbing flex flex-col gap-2 ${
                              isSelectedForSwap
                                ? "border-primary bg-accent/60 ring-2 ring-primary/30"
                                : "border-border bg-card hover:border-primary/60"
                            }`}
                          >
                            <div className="relative h-20 w-full rounded-lg overflow-hidden bg-muted">
                              <img
                                src={slotItem.image}
                                alt={slotItem.title}
                                className="h-full w-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                              <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between">
                                <span className="text-xs font-semibold text-white bg-black/60 px-2 py-0.5 rounded">
                                  {slotItem.mealType}
                                </span>
                                <div className="flex items-center gap-1">
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <button
                                        type="button"
                                        onClick={() => handleTogglePin(day, slotIdx)}
                                        className={`h-6 w-6 rounded-full flex items-center justify-center transition-colors ${
                                          slotItem.pinned
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-black/50 text-white hover:bg-black/75"
                                        }`}
                                      >
                                        <Pin className="h-3 w-3" />
                                      </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      {slotItem.pinned ? "Pinned (Locked)" : "Pin meal"}
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                              </div>
                              <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between text-xs text-white/90">
                                <span>{slotItem.calories} kcal</span>
                                <span className="font-semibold">{slotItem.protein}g P</span>
                              </div>
                            </div>

                            <div className="flex items-start justify-between gap-1">
                              <p className="text-xs font-semibold text-foreground leading-snug line-clamp-2">
                                {slotItem.title}
                              </p>
                              <GripVertical className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
                            </div>

                            <div className="flex items-center justify-between gap-1 pt-1 border-t border-border/60">
                              <button
                                type="button"
                                onClick={() => handleClickSwapSlot(day, slotIdx)}
                                className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
                              >
                                <ArrowRightLeft className="h-3 w-3" />
                                {isSelectedForSwap
                                  ? "Click target..."
                                  : selectedSource
                                  ? "Move Here"
                                  : "Swap Slot"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleCycleSingleMeal(day, slotIdx)}
                                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                              >
                                <RefreshCw className="h-3 w-3" />
                                Alt
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="focus" className="m-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {days.map((day) => {
                const daySlots = schedule[day] || [];
                const cals = daySlots.reduce((s, m) => s + m.calories, 0);
                const prot = daySlots.reduce((s, m) => s + m.protein, 0);
                return (
                  <Card key={day} className="border border-border bg-card">
                    <CardContent className="p-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-base font-heading font-semibold text-foreground">
                          {day} Overview
                        </span>
                        <Badge className="bg-primary text-primary-foreground text-xs">
                          98% Target
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 text-foreground font-medium">
                          <Flame className="h-3.5 w-3.5 text-amber-500" /> {cals} kcal
                        </span>
                        <span className="flex items-center gap-1 text-foreground font-medium">
                          <Beef className="h-3.5 w-3.5 text-primary" /> {prot}g Protein
                        </span>
                      </div>
                      <div className="divide-y divide-border text-xs">
                        {daySlots.map((s) => (
                          <div key={s.mealType} className="py-2 flex justify-between gap-2">
                            <span className="text-muted-foreground font-medium">
                              {s.mealType}:
                            </span>
                            <span className="text-foreground font-semibold text-right truncate">
                              {s.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </TooltipProvider>
    </section>
  );
}

function WeeklyMealPlanSection2() {
  const swapImages = [
    "/images/ui-prototype/2972858.jpg",
    "/images/ui-prototype/2972858.jpg",
    "/images/ui-prototype/2972858.jpg",
    "/images/ui-prototype/2972858.jpg",
  ];

  const allCandidates = [
    {
      id: "alt-1",
      title: "Tuscan White Bean & Kale Ribollita Soup with Chicken",
      prepTime: "20 min",
      calories: 560,
      protein: 45,
      carbs: 48,
      fat: 17,
      match: 99,
      image: swapImages[0],
      note: "Uses overlapping pantry stock & herbs from Monday's lunch.",
    },
    {
      id: "alt-2",
      title: "Ginger-Garlic Beef & Broccoli Cashew Stir-Fry",
      prepTime: "16 min",
      calories: 585,
      protein: 47,
      carbs: 42,
      fat: 22,
      match: 97,
      image: swapImages[1],
      note: "High iron and zinc profile with crisp tender broccoli florets.",
    },
    {
      id: "alt-3",
      title: "Thai Lemongrass Coconut Chicken & Red Lentil Soup",
      prepTime: "22 min",
      calories: 540,
      protein: 43,
      carbs: 44,
      fat: 19,
      match: 96,
      image: swapImages[2],
      note: "Anti-inflammatory turmeric & galangal broth, 100% dairy-free.",
    },
    {
      id: "alt-4",
      title: "Szechuan Sesame Tofu, Snap Pea & Shiitake Wok Skillet",
      prepTime: "15 min",
      calories: 530,
      protein: 39,
      carbs: 46,
      fat: 20,
      match: 94,
      image: swapImages[3],
      note: "Plant-based protein powerhouse ready in 15 minutes flat.",
    },
  ];

  const [batchOffset, setBatchOffset] = useState(0);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const displayedCandidates = allCandidates.map((_, idx) => {
    return allCandidates[(idx + batchOffset) % allCandidates.length];
  });

  const handleApplyCandidate = (id: string) => {
    setAppliedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  return (
    <section className="rounded-xl border border-border bg-secondary/40 p-5 flex flex-col gap-4 w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            Macro-Matched Within ±50 kcal
          </div>
          <h2 className="text-lg font-heading font-semibold text-foreground mt-0.5">
            Smart AI Meal Alternatives (Macro-Matched)
          </h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setBatchOffset((b) => b + 1)}
          className="gap-1.5 text-xs bg-card"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh Alternatives
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayedCandidates.map((cand) => {
          const isApplied = appliedIds.includes(cand.id);
          return (
            <Card
              key={cand.id}
              className="overflow-hidden border border-border bg-card shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={cand.image}
                    alt={cand.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <Badge className="bg-primary text-primary-foreground text-xs border-0">
                      {cand.match}% Match
                    </Badge>
                    <span className="text-xs text-white/90 bg-black/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {cand.prepTime}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <h3 className="text-sm font-heading font-semibold text-white leading-snug line-clamp-1">
                      {cand.title}
                    </h3>
                  </div>
                </div>

                <CardContent className="p-3.5 flex flex-col gap-2.5">
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {cand.note}
                  </p>
                  <MacroBadgeGroup
                    calories={cand.calories}
                    protein={cand.protein}
                    carbs={cand.carbs}
                    fat={cand.fat}
                    size="sm"
                  />
                </CardContent>
              </div>

              <div className="px-3.5 pb-3.5">
                <Button
                  size="sm"
                  variant={isApplied ? "secondary" : "default"}
                  className="w-full text-xs h-8 gap-1.5"
                  onClick={() => handleApplyCandidate(cand.id)}
                >
                  {isApplied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" /> Added to Wednesday Dinner
                    </>
                  ) : (
                    "Swap Into Weekly Plan"
                  )}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default function WeeklyMealPlan() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-6 lg:gap-8 w-full min-w-0">
        <WeeklyMealPlanSection0 />
        <WeeklyMealPlanSection1 />
        <WeeklyMealPlanSection2 />
      </div>
    </div>
  );
}
