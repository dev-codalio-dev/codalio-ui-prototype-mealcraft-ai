import MacroBadgeGroup from "../components/MacroBadgeGroup";
import { ArrowRight, CalendarCheck, Check, CheckCircle2, Clock, Droplets, Flame, Plus, RefreshCw, Send, ShoppingBasket, SlidersHorizontal, Sparkles, Utensils } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";

function LandingSection0() {
  const navigate = useNavigate();
  const [activeDiet, setActiveDiet] = useState("High-Protein Mediterranean");
  const [calorieTarget, setCalorieTarget] = useState(2150);
  const [streakDays] = useState(12);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationBanner, setGenerationBanner] = useState<string | null>(null);
  const [macroDialogOpen, setMacroDialogOpen] = useState(false);

  const featuredMeals = [
    {
      title: "Herb-Crusted Wild Salmon & Citrus Farro",
      subtitle: "Charred broccolini, Meyer lemon tahini drizzle & toasted pine nuts",
      image: "/images/ui-prototype/2756467.jpg",
      prepTime: "22 min",
      calories: 580,
      protein: 46,
      carbs: 44,
      fat: 22,
    },
    {
      title: "Mediterranean Grilled Sea Bass & Crispy Quinoa Salad",
      subtitle: "Heirloom cherry tomatoes, Kalamata olives, cucumber & oregano vinaigrette",
      image: "/images/ui-prototype/2756467.jpg",
      prepTime: "18 min",
      calories: 545,
      protein: 44,
      carbs: 39,
      fat: 21,
    },
    {
      title: "Lemon-Garlic Chicken Skewers & Warm Herbed Tabouli",
      subtitle: "Sumac pickled onions, whipped Greek yogurt tzatziki & baby arugula",
      image: "/images/ui-prototype/2756467.jpg",
      prepTime: "25 min",
      calories: 560,
      protein: 49,
      carbs: 42,
      fat: 19,
    },
    {
      title: "Seared Ahi Tuna Nicoise Bowl with Soft-Boiled Egg",
      subtitle: "Haricots verts, fingerling potatoes, caper-dijon olive oil dressing",
      image: "/images/ui-prototype/2756467.jpg",
      prepTime: "20 min",
      calories: 570,
      protein: 48,
      carbs: 38,
      fat: 23,
    },
  ];

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredMeal = featuredMeals[featuredIndex % featuredMeals.length];

  const handleRegenerateWeek = () => {
    setIsGenerating(true);
    window.setTimeout(() => {
      setFeaturedIndex((prev) => prev + 1);
      setIsGenerating(false);
      setGenerationBanner(
        `AI generated a fresh 7-day ${activeDiet} plan matched to ${calorieTarget} kcal/day!`
      );
    }, 550);
  };

  const handleSwapFeatured = () => {
    setFeaturedIndex((prev) => prev + 1);
  };
  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 lg:p-8 shadow-sm w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              {activeDiet}
            </Badge>
            <Badge
              variant="secondary"
              className="bg-accent text-accent-foreground px-3 py-1 text-xs font-medium gap-1.5"
            >
              <Flame className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              {calorieTarget} kcal Daily Target
            </Badge>
            <Badge
              variant="outline"
              className="px-3 py-1 text-xs font-medium text-muted-foreground gap-1.5"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-primary" />
              {streakDays}-Day Streak
            </Badge>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-foreground tracking-tight leading-tight">
              Your Personalized AI Nutrition &amp; Meal Studio
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Your weekly menu is calibrated for{" "}
              <span className="font-semibold text-foreground">{activeDiet}</span> with{" "}
              <span className="font-semibold text-foreground">150g protein</span> and{" "}
              zero refined seed oils. All 21 meals are synced with your smart grocery list.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              size="lg"
              onClick={handleRegenerateWeek}
              disabled={isGenerating}
              className="gap-2 font-semibold shadow-sm"
            >
              <RefreshCw className={`h-4 w-4 ${isGenerating ? "animate-spin" : ""}`} />
              {isGenerating ? "Optimizing 21 Meals..." : "Regenerate Week with AI"}
            </Button>

            <Dialog open={macroDialogOpen} onOpenChange={setMacroDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-primary" />
                  Customize Macros
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-card text-card-foreground border-border">
                <DialogHeader>
                  <DialogTitle className="font-heading text-xl">
                    Quick Macro &amp; Diet Calibration
                  </DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Dietary Focus
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "High-Protein Mediterranean",
                        "Plant-Forward Longevity",
                        "Lean Athletic Cut",
                        "Low-Glycemic Balanced",
                      ].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setActiveDiet(preset)}
                          className={`text-left text-xs p-2.5 rounded-lg border transition-all ${
                            activeDiet === preset
                              ? "border-primary bg-accent text-accent-foreground font-semibold"
                              : "border-border bg-background text-foreground hover:border-primary/40"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Daily Calorie Target</span>
                      <span className="font-bold text-primary">{calorieTarget} kcal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {[1850, 2000, 2150, 2400, 2650].map((val) => (
                        <Button
                          key={val}
                          type="button"
                          size="sm"
                          variant={calorieTarget === val ? "default" : "outline"}
                          className="flex-1 text-xs"
                          onClick={() => setCalorieTarget(val)}
                        >
                          {val}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => setMacroDialogOpen(false)}
                    className="w-full mt-2"
                  >
                    Apply &amp; Recalculate Plan
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/meal-plan")}
              className="text-primary hover:text-primary gap-1 ml-auto sm:ml-0"
            >
              Open 7-Day Calendar
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {generationBanner && (
            <div className="flex items-center gap-2 text-xs font-medium text-accent-foreground bg-accent px-3.5 py-2 rounded-lg border border-primary/20">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>{generationBanner}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <Card className="overflow-hidden border border-border bg-background/60 shadow-sm">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={featuredMeal.image}
                alt={featuredMeal.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <Badge className="bg-primary text-primary-foreground text-xs border-0">
                  Tonight&apos;s Chef Highlight
                </Badge>
                <span className="text-xs text-white/90 bg-black/50 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {featuredMeal.prepTime}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-lg font-heading font-semibold text-white leading-snug">
                  {featuredMeal.title}
                </h3>
                <p className="text-xs text-white/80 line-clamp-1 mt-0.5">
                  {featuredMeal.subtitle}
                </p>
              </div>
            </div>
            <CardContent className="p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <MacroBadgeGroup
                  calories={featuredMeal.calories}
                  protein={featuredMeal.protein}
                  carbs={featuredMeal.carbs}
                  fat={featuredMeal.fat}
                  size="sm"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSwapFeatured}
                  className="text-xs h-8 gap-1.5"
                >
                  <RefreshCw className="h-3 w-3" />
                  Swap Highlight
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function LandingSection1() {
  type MealSlotItem = {
    slot: string;
    time: string;
    title: string;
    prepTime: string;
    image: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    logged: boolean;
    instructions: string;
  };

  const initialMeals: MealSlotItem[] = [
    {
      slot: "Breakfast",
      time: "8:00 AM",
      title: "Avocado & Poached Egg Sourdough Tartine with Hemp Seeds",
      prepTime: "12 min",
      image: "/images/ui-prototype/2115922.jpg",
      calories: 460,
      protein: 28,
      carbs: 38,
      fat: 21,
      logged: true,
      instructions: "Toast sprouted sourdough, smash ripe Hass avocado with lemon zest, top with two pasture-raised poached eggs, cottage cheese whip, and toasted hemp hearts.",
    },
    {
      slot: "Lunch",
      time: "12:30 PM",
      title: "Mediterranean Tri-Color Quinoa & Herb Chicken Power Bowl",
      prepTime: "15 min",
      image: "/images/ui-prototype/2115922.jpg",
      calories: 590,
      protein: 46,
      carbs: 52,
      fat: 19,
      logged: true,
      instructions: "Layer warm tri-color quinoa with grilled oregano chicken breast, Persian cucumbers, roasted red peppers, feta crumbles, and lemon-olive oil dressing.",
    },
    {
      slot: "Dinner",
      time: "7:00 PM",
      title: "Pan-Seared Wild Salmon with Charred Asparagus & Quinoa",
      prepTime: "20 min",
      image: "/images/ui-prototype/968657.jpg",
      calories: 610,
      protein: 48,
      carbs: 44,
      fat: 23,
      logged: false,
      instructions: "Sear wild salmon skin-side down for 4 minutes until crisp. Serve over fluffy garlic-herb quinoa with blistered asparagus spears and caper vinaigrette.",
    },
    {
      slot: "Snack",
      time: "4:00 PM",
      title: "Greek Yogurt Pistachio & Berry Antioxidant Parfait",
      prepTime: "5 min",
      image: "/images/ui-prototype/2115922.jpg",
      calories: 290,
      protein: 24,
      carbs: 28,
      fat: 9,
      logged: false,
      instructions: "Fold 0% strained Greek yogurt with vanilla bean paste, layer with fresh blackberries, crushed roasted pistachios, and chia seeds.",
    },
  ];

  const swapBackups: Record<string, MealSlotItem> = {
    Breakfast: {
      slot: "Breakfast",
      time: "8:00 AM",
      title: "Spinach, Feta & Egg White Frittata with Berries",
      prepTime: "10 min",
      image: "/images/ui-prototype/2115922.jpg",
      calories: 440,
      protein: 34,
      carbs: 32,
      fat: 18,
      logged: true,
      instructions: "Whisk whole eggs and egg whites with baby spinach, sun-dried tomatoes, and sheep's milk feta. Bake or skillet-cook until fluffy.",
    },
    Lunch: {
      slot: "Lunch",
      time: "12:30 PM",
      title: "Lemon-Herb Shrimp & Avocado Farro Salad",
      prepTime: "14 min",
      image: "/images/ui-prototype/2115922.jpg",
      calories: 570,
      protein: 44,
      carbs: 49,
      fat: 20,
      logged: true,
      instructions: "Toss chilled cooked farro with seared garlic shrimp, diced avocado, radish slices, and fresh dill vinaigrette.",
    },
    Dinner: {
      slot: "Dinner",
      time: "7:00 PM",
      title: "Za'atar Roasted Chicken Thighs & Sweet Potato Mash",
      prepTime: "22 min",
      image: "/images/ui-prototype/2115922.jpg",
      calories: 595,
      protein: 47,
      carbs: 46,
      fat: 22,
      logged: false,
      instructions: "Roast za'atar-rubbed chicken thighs with garlic cloves and serve alongside olive-oil whipped sweet potatoes and steamed greens.",
    },
    Snack: {
      slot: "Snack",
      time: "4:00 PM",
      title: "Edamame, Matcha & Roasted Almond Protein Box",
      prepTime: "4 min",
      image: "/images/ui-prototype/968657.jpg",
      calories: 280,
      protein: 22,
      carbs: 24,
      fat: 11,
      logged: false,
      instructions: "Steam sea-salt edamame pods and pair with roasted tamari almonds and an iced matcha protein latte.",
    },
  };

  const [meals, setMeals] = useState<MealSlotItem[]>(initialMeals);
  const [swappedMap, setSwappedMap] = useState<Record<string, boolean>>({});
  const [waterCups, setWaterCups] = useState(5);
  const [extraSnackLogged, setExtraSnackLogged] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<MealSlotItem | null>(null);
  const calorieTarget = 2150;

  const handleToggleLog = (slot: string) => {
    setMeals((prev) =>
      prev.map((m) => (m.slot === slot ? { ...m, logged: !m.logged } : m))
    );
  };

  const handleSwapSlot = (slot: string) => {
    const isSwapped = swappedMap[slot];
    setSwappedMap((prev) => ({ ...prev, [slot]: !isSwapped }));
    setMeals((prev) =>
      prev.map((m) => {
        if (m.slot !== slot) return m;
        const replacement = isSwapped
          ? initialMeals.find((init) => init.slot === slot)!
          : swapBackups[slot];
        return { ...replacement, logged: m.logged };
      })
    );
  };

  const handleLogQuickSnack = () => {
    setExtraSnackLogged((prev) => !prev);
  };

  const loggedMeals = meals.filter((m) => m.logged);
  const totalCalories =
    loggedMeals.reduce((acc, m) => acc + m.calories, 0) + (extraSnackLogged ? 160 : 0);
  const totalProtein =
    loggedMeals.reduce((acc, m) => acc + m.protein, 0) + (extraSnackLogged ? 24 : 0);
  const totalCarbs =
    loggedMeals.reduce((acc, m) => acc + m.carbs, 0) + (extraSnackLogged ? 8 : 0);
  const totalFat =
    loggedMeals.reduce((acc, m) => acc + m.fat, 0) + (extraSnackLogged ? 3 : 0);
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-heading font-semibold text-foreground">
              Today&apos;s Meal Lineup
            </h2>
            <p className="text-xs text-muted-foreground">
              Check off meals as you eat to update your live macro rings, or swap any slot on the fly.
            </p>
          </div>
          <Badge variant="outline" className="text-xs font-medium">
            {meals.filter((m) => m.logged).length} of {meals.length} Logged Today
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {meals.map((meal) => (
            <Card
              key={meal.slot}
              className={`overflow-hidden border transition-all flex flex-col ${
                meal.logged
                  ? "border-primary/40 bg-accent/25"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={meal.image}
                  alt={meal.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <Badge className="bg-black/65 text-white border-0 text-xs font-semibold">
                    {meal.slot} • {meal.time}
                  </Badge>
                  {meal.logged && (
                    <Badge className="bg-primary text-primary-foreground border-0 text-xs gap-1">
                      <Check className="h-3 w-3" /> Logged
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-base font-heading font-semibold text-white leading-snug line-clamp-1">
                    {meal.title}
                  </h3>
                  <span className="text-xs text-white/80 flex items-center gap-1 mt-0.5">
                    <Clock className="h-3 w-3" /> {meal.prepTime} prep
                  </span>
                </div>
              </div>

              <CardContent className="p-4 flex-1 flex flex-col justify-between gap-3">
                <MacroBadgeGroup
                  calories={meal.calories}
                  protein={meal.protein}
                  carbs={meal.carbs}
                  fat={meal.fat}
                  size="sm"
                />

                <div className="flex items-center gap-2 pt-1">
                  <Button
                    size="sm"
                    variant={meal.logged ? "secondary" : "default"}
                    className="flex-1 text-xs h-8 gap-1"
                    onClick={() => handleToggleLog(meal.slot)}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {meal.logged ? "Logged" : "Log Meal"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs h-8 px-2.5 gap-1"
                    onClick={() => handleSwapSlot(meal.slot)}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Swap
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-xs h-8 px-2.5"
                    onClick={() => setSelectedRecipe(meal)}
                  >
                    Recipe
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="lg:col-span-4 flex flex-col gap-4">
        <Card className="border border-border bg-card shadow-sm flex-1 flex flex-col justify-between">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-heading">
                Daily Macro &amp; Hydration Tracker
              </CardTitle>
              <Flame className="h-5 w-5 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground">
              Live intake calculated from your logged meals &amp; snacks
            </p>
          </CardHeader>

          <CardContent className="flex flex-col gap-5">
            <div className="rounded-xl bg-secondary/60 p-4 border border-border/60 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                  Calories Consumed
                </span>
                <div className="text-2xl font-heading font-bold text-foreground mt-0.5">
                  {totalCalories}{" "}
                  <span className="text-sm font-sans font-normal text-muted-foreground">
                    / {calorieTarget} kcal
                  </span>
                </div>
              </div>
              <Badge className="bg-primary text-primary-foreground text-xs px-2.5 py-1">
                {Math.max(0, calorieTarget - totalCalories)} kcal left
              </Badge>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-foreground">Protein (Target 150g)</span>
                  <span className="text-muted-foreground font-medium">
                    {totalProtein}g / 150g ({Math.min(100, Math.round((totalProtein / 150) * 100))}%)
                  </span>
                </div>
                <Progress value={Math.min(100, (totalProtein / 150) * 100)} className="h-2" />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-foreground">Smart Carbs (Target 195g)</span>
                  <span className="text-muted-foreground font-medium">
                    {totalCarbs}g / 195g ({Math.min(100, Math.round((totalCarbs / 195) * 100))}%)
                  </span>
                </div>
                <Progress value={Math.min(100, (totalCarbs / 195) * 100)} className="h-2" />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-foreground">Healthy Fats (Target 75g)</span>
                  <span className="text-muted-foreground font-medium">
                    {totalFat}g / 75g ({Math.min(100, Math.round((totalFat / 75) * 100))}%)
                  </span>
                </div>
                <Progress value={Math.min(100, (totalFat / 75) * 100)} className="h-2" />
              </div>
            </div>

            <div className="rounded-xl border border-border p-3.5 bg-background/50 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span className="text-xs font-semibold text-foreground">
                    Hydration ({waterCups} / 8 cups)
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs px-2.5 gap-1"
                  onClick={() => setWaterCups((c) => Math.min(12, c + 1))}
                >
                  <Plus className="h-3 w-3" /> +1 Cup
                </Button>
              </div>
              <div className="grid grid-cols-8 gap-1.5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setWaterCups(idx + 1)}
                    aria-label={`Set water intake to ${idx + 1} cups`}
                    className={`h-2.5 rounded-full transition-colors ${
                      idx < waterCups
                        ? "bg-primary"
                        : "bg-secondary hover:bg-primary/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <Button
                variant="secondary"
                size="sm"
                className="w-full text-xs gap-1.5"
                onClick={handleLogQuickSnack}
              >
                <Utensils className="h-3.5 w-3.5 text-primary" />
                {extraSnackLogged
                  ? "Post-Workout Matcha Shake Logged (+160 kcal)"
                  : "+ Log Quick Protein Shake (160 kcal, 24g P)"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={Boolean(selectedRecipe)}
        onOpenChange={(open) => !open && setSelectedRecipe(null)}
      >
        <DialogContent className="sm:max-w-lg bg-card text-card-foreground border-border">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 text-xs text-primary font-semibold uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {selectedRecipe.slot} Recipe Card
                </div>
                <DialogTitle className="text-xl font-heading">
                  {selectedRecipe.title}
                </DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <img
                  src={selectedRecipe.image}
                  alt={selectedRecipe.title}
                  className="w-full h-48 object-cover rounded-xl"
                />
                <MacroBadgeGroup
                  calories={selectedRecipe.calories}
                  protein={selectedRecipe.protein}
                  carbs={selectedRecipe.carbs}
                  fat={selectedRecipe.fat}
                />
                <div className="text-xs text-muted-foreground space-y-2">
                  <p className="font-semibold text-foreground text-sm">
                    Chef Instructions ({selectedRecipe.prepTime}):
                  </p>
                  <p>{selectedRecipe.instructions}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function LandingSection2() {
  const navigate = useNavigate();

  const [items, setItems] = useState([
    { id: "g1", name: "Wild Alaskan Salmon Fillets", qty: "2 fillets (12 oz)", aisle: "Seafood", checked: false },
    { id: "g2", name: "Organic Baby Asparagus Spears", qty: "1 bunch", aisle: "Produce", checked: false },
    { id: "g3", name: "Tri-Color Organic Quinoa", qty: "1 cup dry", aisle: "Pantry", checked: true },
    { id: "g4", name: "Cold-Pressed Tahini Paste", qty: "2 tbsp", aisle: "Pantry", checked: true },
    { id: "g5", name: "Strained 0% Greek Yogurt", qty: "16 oz tub", aisle: "Dairy", checked: false },
    { id: "g6", name: "Fresh Dill & Italian Parsley", qty: "1 bunch", aisle: "Produce", checked: false },
  ]);

  const promptSuggestions = [
    "Swap dairy for coconut cream",
    "High-protein vegetarian swap for tonight",
    "20-min meal with chicken, spinach & lemon",
  ];

  const [query, setQuery] = useState("");
  const [aiReply, setAiReply] = useState(
    "For tonight's Herb-Crusted Salmon, you can swap the Meyer lemon tahini sauce for blended silken tofu + lemon zest + garlic to save 70 kcal and boost protein by +6g."
  );
  const [macroNote, setMacroNote] = useState(
    "Macro impact: -70 kcal • +6g Protein • 0g Carbs • -8g Fat (100% Dairy-Free)"
  );

  const handleToggleGrocery = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleAddQuickItem = () => {
    if (items.some((i) => i.id === "g7")) return;
    setItems((prev) => [
      ...prev,
      { id: "g7", name: "Organic Meyer Lemons", qty: "3 count", aisle: "Produce", checked: false },
    ]);
  };

  const responsesMap: Record<string, { reply: string; macro: string }> = {
    "Swap dairy for coconut cream": {
      reply:
        "Use 3 tbsp light culinary coconut milk whisked with 1 tsp nutritional yeast and lemon juice. It replicates creamy mouthfeel without lactose or casein.",
      macro: "Macro impact: +15 kcal • 0g Lactose • Paleo & Dairy-Free Friendly",
    },
    "High-protein vegetarian swap for tonight": {
      reply:
        "Replace the 6 oz salmon fillet with pan-seared halloumi + 3/4 cup crispy roasted edamame and hemp seeds over your herbed farro.",
      macro: "Macro impact: -10 kcal • 43g Complete Plant Protein • +7g Fiber",
    },
    "20-min meal with chicken, spinach & lemon": {
      reply:
        "One-Pan Lemon Piccata Chicken Skillet: sear thin chicken cutlets (6 min), deglaze with lemon juice, capers & bone broth, and wilt 4 cups baby spinach right in the pan.",
      macro: "Macro impact: 490 kcal • 52g Protein • 12g Carbs • 18g Healthy Fats",
    },
  };

  const handleSelectChip = (chip: string) => {
    const match = responsesMap[chip];
    if (match) {
      setAiReply(match.reply);
      setMacroNote(match.macro);
    }
  };

  const handleAskChef = () => {
    if (!query.trim()) return;
    setAiReply(
      `For "${query.trim()}": Use a 1:1 portion of garlic-marinated tempeh or wild cod fillet with extra lemon zest and toasted pumpkin seeds to keep your evening protein above 45g.`
    );
    setMacroNote("Macro impact: ±20 kcal • Preserves 98% of your daily macro ring target");
    setQuery("");
  };
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      <div className="lg:col-span-6">
        <Card className="h-full border border-border bg-card rounded-xl shadow-sm flex flex-col justify-between">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShoppingBasket className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-heading">
                  Tonight&apos;s Prep &amp; Missing Ingredients
                </CardTitle>
              </div>
              <Badge variant="secondary" className="text-xs">
                {items.filter((i) => !i.checked).length} to grab
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Auto-synced with Tonight&apos;s Dinner &amp; Tomorrow&apos;s Breakfast prep
            </p>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <div className="divide-y divide-border rounded-xl border border-border bg-background/50">
              {items.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Checkbox
                      checked={item.checked}
                      onCheckedChange={() => handleToggleGrocery(item.id)}
                    />
                    <span
                      className={`text-sm font-medium truncate ${
                        item.checked
                          ? "line-through text-muted-foreground"
                          : "text-foreground"
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground">{item.qty}</span>
                    <Badge variant="outline" className="text-xs">
                      {item.aisle}
                    </Badge>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddQuickItem}
                className="text-xs gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Organic Lemons
              </Button>
              <Button
                size="sm"
                onClick={() => navigate("/grocery-list")}
                className="text-xs gap-1.5"
              >
                Full Smart Grocery List
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-6">
        <Card className="h-full border border-border bg-secondary/40 rounded-xl shadow-sm flex flex-col justify-between">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg font-heading">
                  Quick AI Ingredient Swap &amp; Leftover Rescue
                </CardTitle>
              </div>
              <Badge className="bg-primary text-primary-foreground text-xs">
                Chef AI Online
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Missing an ingredient or have extra produce in the crisper? Ask Chef AI for an instant macro-neutral swap.
            </p>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {promptSuggestions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSelectChip(chip)}
                  className="text-xs px-3 py-1.5 rounded-full border border-primary/25 bg-card text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-card p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <CheckCircle2 className="h-4 w-4" />
                <span>AI Chef Recommendation</span>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{aiReply}</p>
              <span className="text-xs text-muted-foreground">{macroNote}</span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskChef();
              }}
              className="flex items-center gap-2"
            >
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., Replace salmon with a vegetarian protein..."
                className="bg-card text-sm"
              />
              <Button type="submit" size="sm" className="shrink-0 gap-1.5 h-9 px-4">
                <Send className="h-3.5 w-3.5" />
                Ask Chef
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-6 lg:gap-8 w-full min-w-0">
        <LandingSection0 />
        <LandingSection1 />
        <LandingSection2 />
      </div>
    </div>
  );
}
