import { Check, CheckCircle2, ChefHat, Clock, Flame, Leaf, Plus, ShieldAlert, Sparkles, X } from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Switch } from "../components/ui/switch";

function DietarySettingsSection0() {
  const dietStyles = [
    {
      name: "Mediterranean",
      desc: "Wild seafood, extra-virgin olive oil, legumes, fresh herbs & lean poultry.",
    },
    {
      name: "High-Protein Balanced",
      desc: "30–35% daily calories from bioavailable protein for muscle & satiety.",
    },
    {
      name: "Plant-Based / Vegan",
      desc: "100% plant-derived whole foods, tempeh, lentils, hemp seeds & tahini.",
    },
    {
      name: "Pescatarian",
      desc: "Omega-3 rich fish & shellfish paired with vibrant seasonal produce.",
    },
    {
      name: "Low-Carb Keto",
      desc: "Under 35g net carbs daily with avocado, olive oil, greens & clean proteins.",
    },
    {
      name: "Paleo",
      desc: "Grain-free, dairy-free whole foods focused on roots, greens & pasture meats.",
    },
  ];

  const allergens = [
    "Peanuts",
    "Tree Nuts",
    "Dairy / Lactose",
    "Gluten / Wheat",
    "Shellfish",
    "Soy",
    "Eggs",
    "Sesame",
  ];

  const [selectedDiet, setSelectedDiet] = useState("High-Protein Balanced");
  const [activeAllergens, setActiveAllergens] = useState<string[]>(["Peanuts"]);
  const [strictFilter, setStrictFilter] = useState(true);
  const [dislikedList, setDislikedList] = useState<string[]>([
    "Cilantro",
    "Blue Cheese",
    "Artificial Sweeteners",
  ]);
  const [newDislike, setNewDislike] = useState("");

  const toggleAllergen = (alg: string) => {
    setActiveAllergens((prev) =>
      prev.includes(alg) ? prev.filter((a) => a !== alg) : [...prev, alg]
    );
  };

  const handleAddDisliked = () => {
    const val = newDislike.trim();
    if (!val || dislikedList.includes(val)) return;
    setDislikedList((prev) => [...prev, val]);
    setNewDislike("");
  };

  const handleRemoveDisliked = (item: string) => {
    setDislikedList((prev) => prev.filter((i) => i !== item));
  };
  return (
    <section className="w-full">
      <Card className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col gap-6">
        <CardHeader className="p-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
                <Leaf className="h-3.5 w-3.5" />
                Personal Culinary DNA
              </div>
              <CardTitle className="text-xl font-heading mt-0.5">
                Dietary Style, Allergies &amp; Ingredient Exclusions
              </CardTitle>
            </div>
            <Badge className="bg-primary text-primary-foreground text-xs">
              Active: {selectedDiet}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-0 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Primary Dietary Architecture
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {dietStyles.map((style) => {
                const isSelected = selectedDiet === style.name;
                return (
                  <button
                    key={style.name}
                    type="button"
                    onClick={() => setSelectedDiet(style.name)}
                    className={`text-left rounded-xl border p-3.5 transition-all flex flex-col gap-1 ${
                      isSelected
                        ? "border-primary bg-accent/60 shadow-sm"
                        : "border-border bg-background/60 hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-heading font-semibold text-foreground">
                        {style.name}
                      </span>
                      {isSelected && <Check className="h-4 w-4 text-primary" />}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {style.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-border">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <ShieldAlert className="h-3.5 w-3.5 text-destructive" />
                  Allergies &amp; Strict Intolerances
                </Label>
                <div className="flex items-center gap-2">
                  <Switch
                    id="strict-allergy"
                    checked={strictFilter}
                    onCheckedChange={setStrictFilter}
                  />
                  <Label htmlFor="strict-allergy" className="text-xs font-medium">
                    Strict Trace Exclusion
                  </Label>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {allergens.map((alg) => {
                  const isBlocked = activeAllergens.includes(alg);
                  return (
                    <button
                      key={alg}
                      type="button"
                      onClick={() => toggleAllergen(alg)}
                      className={`text-xs px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 ${
                        isBlocked
                          ? "bg-destructive text-destructive-foreground border-destructive font-semibold"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      }`}
                    >
                      {isBlocked && <X className="h-3.5 w-3.5" />}
                      {alg}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Disliked Ingredients (Never Suggest)
              </Label>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddDisliked();
                }}
                className="flex items-center gap-2"
              >
                <Input
                  value={newDislike}
                  onChange={(e) => setNewDislike(e.target.value)}
                  placeholder="Add disliked food (e.g. Anchovies, Olives)..."
                  className="bg-background text-xs h-9"
                />
                <Button type="submit" size="sm" variant="outline" className="h-9 text-xs gap-1">
                  <Plus className="h-3.5 w-3.5" />
                  Exclude
                </Button>
              </form>

              <div className="flex flex-wrap gap-1.5">
                {dislikedList.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="text-xs px-2.5 py-1 flex items-center gap-1.5"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveDisliked(item)}
                      aria-label={`Remove ${item}`}
                      className="hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function DietarySettingsSection1() {
  const appliances = [
    "Air Fryer",
    "Instant Pot / Pressure Cooker",
    "Sheet Pan / Oven",
    "Blender / Food Processor",
    "Cast Iron Skillet",
  ];

  const [goalPreset, setGoalPreset] = useState("Lean Muscle & Energy");
  const [calories, setCalories] = useState(2150);
  const [proteinPct, setProteinPct] = useState(30);
  const [carbsPct, setCarbsPct] = useState(40);
  const [fatPct, setFatPct] = useState(30);

  const [household, setHousehold] = useState("2");
  const [maxMinutes, setMaxMinutes] = useState("25");
  const [selectedAppliances, setSelectedAppliances] = useState<string[]>([
    "Air Fryer",
    "Sheet Pan / Oven",
    "Cast Iron Skillet",
  ]);
  const [batchLeftovers, setBatchLeftovers] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleApplyGoalPreset = (preset: string) => {
    setGoalPreset(preset);
    if (preset === "Lean Muscle & Energy") {
      setCalories(2150);
      setProteinPct(30);
      setCarbsPct(40);
      setFatPct(30);
    } else if (preset === "Sustainable Fat Loss") {
      setCalories(1850);
      setProteinPct(35);
      setCarbsPct(35);
      setFatPct(30);
    } else if (preset === "Athletic Endurance") {
      setCalories(2550);
      setProteinPct(25);
      setCarbsPct(50);
      setFatPct(25);
    } else {
      setCalories(2050);
      setProteinPct(35);
      setCarbsPct(40);
      setFatPct(25);
    }
  };

  const adjustProtein = (delta: number) => {
    const nextP = Math.min(45, Math.max(20, proteinPct + delta));
    const diff = nextP - proteinPct;
    setProteinPct(nextP);
    setCarbsPct((c) => Math.max(20, c - diff));
  };

  const toggleAppliance = (app: string) => {
    setSelectedAppliances((prev) =>
      prev.includes(app) ? prev.filter((a) => a !== app) : [...prev, app]
    );
  };

  const handleSaveProfile = () => {
    setSavedSuccess(true);
    window.setTimeout(() => setSavedSuccess(false), 4000);
  };

  const proteinGrams = Math.round((calories * (proteinPct / 100)) / 4);
  const carbsGrams = Math.round((calories * (carbsPct / 100)) / 4);
  const fatGrams = Math.round((calories * (fatPct / 100)) / 9);
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      <Card className="lg:col-span-6 rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between gap-5">
        <CardHeader className="p-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <Flame className="h-3.5 w-3.5" />
              Calorie &amp; Macro Split Engine
            </div>
            <Badge variant="secondary" className="text-xs">
              {goalPreset}
            </Badge>
          </div>
          <CardTitle className="text-xl font-heading mt-0.5">
            Macro &amp; Calorie Goal Customizer
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0 flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-2">
            {[
              "Lean Muscle & Energy",
              "Sustainable Fat Loss",
              "Athletic Endurance",
              "Body Recomposition",
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleApplyGoalPreset(preset)}
                className={`text-left text-xs p-2.5 rounded-xl border transition-all ${
                  goalPreset === preset
                    ? "border-primary bg-accent text-accent-foreground font-semibold"
                    : "border-border bg-background text-foreground hover:border-primary/40"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-background/60 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Daily Calorie Target
              </span>
              <span className="text-xl font-heading font-bold text-primary">
                {calories} kcal / day
              </span>
            </div>
            <Slider
              value={[calories]}
              min={1500}
              max={3200}
              step={50}
              onValueChange={(vals) => setCalories(vals[0] || 2150)}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1,500 kcal</span>
              <span>2,150 kcal (Recommended)</span>
              <span>3,200 kcal</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Macro Ratio Breakdown
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleApplyGoalPreset("Lean Muscle & Energy")}
                className="h-7 text-xs text-primary px-2 gap-1"
              >
                <Sparkles className="h-3 w-3" />
                AI Optimal Split (30/40/30)
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-border bg-secondary/40 p-3 flex flex-col gap-1">
                <span className="text-xs text-muted-foreground font-medium">
                  Protein ({proteinPct}%)
                </span>
                <span className="text-lg font-heading font-bold text-foreground">
                  {proteinGrams}g
                </span>
                <div className="flex items-center gap-1 mt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-6 px-2 text-xs"
                    onClick={() => adjustProtein(-5)}
                  >
                    -5%
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-6 px-2 text-xs"
                    onClick={() => adjustProtein(5)}
                  >
                    +5%
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-secondary/40 p-3 flex flex-col gap-1">
                <span className="text-xs text-muted-foreground font-medium">
                  Smart Carbs ({carbsPct}%)
                </span>
                <span className="text-lg font-heading font-bold text-foreground">
                  {carbsGrams}g
                </span>
                <span className="text-xs text-muted-foreground mt-1">
                  Auto-balanced
                </span>
              </div>

              <div className="rounded-xl border border-border bg-secondary/40 p-3 flex flex-col gap-1">
                <span className="text-xs text-muted-foreground font-medium">
                  Healthy Fat ({fatPct}%)
                </span>
                <span className="text-lg font-heading font-bold text-foreground">
                  {fatGrams}g
                </span>
                <span className="text-xs text-muted-foreground mt-1">
                  Hormone &amp; Omega support
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-6 rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between gap-5">
        <CardHeader className="p-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <ChefHat className="h-3.5 w-3.5" />
              Kitchen Equipment &amp; Routine
            </div>
            <Badge variant="outline" className="text-xs gap-1">
              <Clock className="h-3 w-3 text-primary" /> Max {maxMinutes} mins
            </Badge>
          </div>
          <CardTitle className="text-xl font-heading mt-0.5">
            Kitchen &amp; Schedule Preferences
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-semibold text-foreground">
                Default Household Size
              </Label>
              <Select value={household} onValueChange={setHousehold}>
                <SelectTrigger className="bg-background text-xs h-9">
                  <SelectValue placeholder="Household size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Person (Solo Prep)</SelectItem>
                  <SelectItem value="2">2 People (Couple)</SelectItem>
                  <SelectItem value="4">4 People (Family)</SelectItem>
                  <SelectItem value="6">6 People (Large Batch)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-semibold text-foreground">
                Max Weeknight Cook Time
              </Label>
              <Select value={maxMinutes} onValueChange={setMaxMinutes}>
                <SelectTrigger className="bg-background text-xs h-9">
                  <SelectValue placeholder="Max cook time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 Minutes (Express Only)</SelectItem>
                  <SelectItem value="25">25 Minutes (Standard Weeknight)</SelectItem>
                  <SelectItem value="35">35 Minutes (Relaxed Chef)</SelectItem>
                  <SelectItem value="45">45 Minutes (Gourmet Prep)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Available Kitchen Appliances
            </Label>
            <div className="flex flex-wrap gap-2">
              {appliances.map((app) => {
                const active = selectedAppliances.includes(app);
                return (
                  <button
                    key={app}
                    type="button"
                    onClick={() => toggleAppliance(app)}
                    className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
                      active
                        ? "bg-primary text-primary-foreground border-primary font-semibold"
                        : "bg-background text-foreground border-border hover:border-primary/40"
                    }`}
                  >
                    {app}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-secondary/40 p-3.5 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <Label htmlFor="batch-leftovers" className="text-xs font-semibold text-foreground">
                Cook Once, Eat Twice (Smart Leftover Lunches)
              </Label>
              <span className="text-xs text-muted-foreground">
                Automatically doubles evening dinner portions so next day&apos;s lunch requires zero cooking.
              </span>
            </div>
            <Switch
              id="batch-leftovers"
              checked={batchLeftovers}
              onCheckedChange={setBatchLeftovers}
            />
          </div>
        </CardContent>

        <CardFooter className="p-0 pt-2 flex items-center justify-between gap-3">
          {savedSuccess && (
            <span className="text-xs font-semibold text-primary flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              Profile saved! AI Meal Engine recalibrated.
            </span>
          )}
          <Button
            onClick={handleSaveProfile}
            className="ml-auto gap-1.5 text-xs"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Save &amp; Recalibrate AI Meal Plan
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}

export default function DietarySettings() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-6 lg:gap-8 w-full min-w-0">
        <DietarySettingsSection0 />
        <DietarySettingsSection1 />
      </div>
    </div>
  );
}
