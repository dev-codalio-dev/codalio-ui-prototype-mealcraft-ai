import MacroBadgeGroup from "../components/MacroBadgeGroup";
import RecipeCard from "../components/RecipeCard";
import { ArrowRightLeft, Check, CheckCircle2, ChefHat, Clock, Heart, Search, SlidersHorizontal, Sparkles, Star, Users, X } from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

function RecipeExplorerSection0() {
  const dietTags = [
    "High-Protein",
    "Mediterranean",
    "Gluten-Free",
    "Dairy-Free",
    "Plant-Based",
    "Under 25 Mins",
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "High-Protein",
    "Mediterranean",
  ]);
  const [sortBy, setSortBy] = useState("AI Match Score");
  const [activeTab, setActiveTab] = useState("all");

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm w-full">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ingredient, cuisine, or macro goal (e.g. 'salmon', 'under 20 min', '45g protein')..."
            className="pl-9 pr-9 bg-background text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all" className="text-xs">
                All Curated (24)
              </TabsTrigger>
              <TabsTrigger value="saved" className="text-xs">
                Saved Favorites (8)
              </TabsTrigger>
              <TabsTrigger value="quick" className="text-xs">
                Under 20 Min
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px] h-9 text-xs bg-background">
              <SelectValue placeholder="Sort recipes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="AI Match Score">Sort: AI Match Score</SelectItem>
              <SelectItem value="Highest Rated">Sort: Highest Rated</SelectItem>
              <SelectItem value="Fastest Prep">Sort: Fastest Prep</SelectItem>
              <SelectItem value="Highest Protein">Sort: Highest Protein</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/60">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-muted-foreground mr-1 flex items-center gap-1">
            <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
            Dietary Tags:
          </span>
          {dietTags.map((tag) => {
            const isSelected = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary font-semibold"
                    : "bg-background text-foreground border-border hover:border-primary/50"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="secondary" className="gap-1 text-xs">
            <Sparkles className="h-3 w-3 text-primary" />
            Sorted by {sortBy}
          </Badge>
          {selectedTags.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedTags([])}
              className="h-7 text-xs px-2"
            >
              Reset Filters
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function RecipeExplorerSection1() {
  type CatalogRecipe = {
    id: string;
    title: string;
    image: string;
    prepTime: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    rating: number;
    aiMatchScore: number;
    tags: string[];
    summary: string;
  };

  const catalogImages = [
    "/images/ui-prototype/7976081.jpg",
    "/images/ui-prototype/7976081.jpg",
    "/images/ui-prototype/7976081.jpg",
    "/images/ui-prototype/7976081.jpg",
  ];

  const recipesCatalog: CatalogRecipe[] = [
    {
      id: "rec-1",
      title: "Golden Turmeric Chickpea & Spinach Coconut Curry",
      image: catalogImages[0],
      prepTime: "22 min",
      calories: 520,
      protein: 36,
      carbs: 48,
      fat: 19,
      rating: 4.9,
      aiMatchScore: 98,
      tags: ["High-Protein", "Plant-Based", "Dairy-Free"],
      summary: "Simmered heirloom chickpeas and organic baby spinach in a fragrant lemongrass-turmeric broth boosted with hemp hearts and red lentils.",
    },
    {
      id: "rec-2",
      title: "Charred Lemon Chicken & Crispy Halloumi Harvest Salad",
      image: catalogImages[1],
      prepTime: "18 min",
      calories: 560,
      protein: 49,
      carbs: 34,
      fat: 24,
      rating: 4.8,
      aiMatchScore: 97,
      tags: ["High-Protein", "Mediterranean", "Gluten-Free"],
      summary: "Pasture-raised oregano chicken breast tossed with golden pan-seared halloumi, pomegranate arils, Persian cucumbers, and mint.",
    },
    {
      id: "rec-3",
      title: "Green Goddess Avocado, Edamame & Quinoa Power Salad",
      image: catalogImages[2],
      prepTime: "15 min",
      calories: 490,
      protein: 34,
      carbs: 44,
      fat: 20,
      rating: 4.7,
      aiMatchScore: 95,
      tags: ["Mediterranean", "Plant-Based", "Under 25 Mins"],
      summary: "Crisp baby kale and tri-color quinoa coated in a tarragon-avocado Greek yogurt dressing with roasted pumpkin seeds.",
    },
    {
      id: "rec-4",
      title: "Thai Red Curry Wild Prawns with Jasmine Cauliflower Rice",
      image: catalogImages[3],
      prepTime: "20 min",
      calories: 475,
      protein: 45,
      carbs: 28,
      fat: 19,
      rating: 4.9,
      aiMatchScore: 96,
      tags: ["High-Protein", "Dairy-Free", "Under 25 Mins"],
      summary: "Wild-caught tiger prawns poached in kaffir lime and red curry aromatics over half-jasmine, half-cauliflower rice.",
    },
    {
      id: "rec-5",
      title: "Za'atar Seared Salmon & Pomegranate Tabbouleh Bowl",
      image: catalogImages[1],
      prepTime: "20 min",
      calories: 590,
      protein: 47,
      carbs: 41,
      fat: 23,
      rating: 5.0,
      aiMatchScore: 99,
      tags: ["High-Protein", "Mediterranean", "Dairy-Free"],
      summary: "Omega-3 rich wild salmon crusted in toasted sesame za'atar over finely chopped parsley-mint bulgur tabbouleh.",
    },
    {
      id: "rec-6",
      title: "Smoky Chipotle Chicken & Black Bean Burrito Bowl",
      image: catalogImages[0],
      prepTime: "24 min",
      calories: 580,
      protein: 51,
      carbs: 49,
      fat: 18,
      rating: 4.8,
      aiMatchScore: 94,
      tags: ["High-Protein", "Gluten-Free", "Under 25 Mins"],
      summary: "Adobo-marinated grilled chicken breast with cilantro-lime brown rice, Pico de Gallo, and whipped avocado crema.",
    },
  ];

  const [favorites, setFavorites] = useState<string[]>(["rec-1", "rec-5"]);
  const [addedIds, setAddedIds] = useState<string[]>(["rec-2"]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [inspectedRecipe, setInspectedRecipe] = useState<CatalogRecipe | null>(null);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToPlan = (id: string) => {
    setAddedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const visibleRecipes = showSavedOnly
    ? recipesCatalog.filter((r) => favorites.includes(r.id))
    : recipesCatalog;
  return (
    <section className="flex flex-col gap-4 w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Curated AI Recipe Collection
          </h2>
          <p className="text-xs text-muted-foreground">
            Personalized to your macro profile with one-click meal plan insertion and nutrition scaling.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={showSavedOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowSavedOnly((prev) => !prev)}
            className="text-xs gap-1.5"
          >
            <Heart className={`h-3.5 w-3.5 ${showSavedOnly ? "fill-current" : ""}`} />
            {showSavedOnly ? "Showing Saved Only" : `Saved (${favorites.length})`}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            id={recipe.id}
            title={recipe.title}
            image={recipe.image}
            prepTime={recipe.prepTime}
            calories={recipe.calories}
            protein={recipe.protein}
            carbs={recipe.carbs}
            fat={recipe.fat}
            rating={recipe.rating}
            aiMatchScore={recipe.aiMatchScore}
            tags={recipe.tags}
            isFavorite={favorites.includes(recipe.id)}
            addedToPlan={addedIds.includes(recipe.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToPlan={handleAddToPlan}
            onInspect={() => setInspectedRecipe(recipe)}
          />
        ))}
      </div>

      <Dialog
        open={Boolean(inspectedRecipe)}
        onOpenChange={(o) => !o && setInspectedRecipe(null)}
      >
        <DialogContent className="sm:max-w-lg bg-card text-card-foreground border-border">
          {inspectedRecipe && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {inspectedRecipe.aiMatchScore}% AI Macro Match
                </div>
                <DialogTitle className="text-xl font-heading">
                  {inspectedRecipe.title}
                </DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <img
                  src={inspectedRecipe.image}
                  alt={inspectedRecipe.title}
                  className="w-full h-48 object-cover rounded-xl"
                />
                <MacroBadgeGroup
                  calories={inspectedRecipe.calories}
                  protein={inspectedRecipe.protein}
                  carbs={inspectedRecipe.carbs}
                  fat={inspectedRecipe.fat}
                />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {inspectedRecipe.summary}
                </p>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
                  <Badge variant="secondary" className="text-xs">
                    Prep Time: {inspectedRecipe.prepTime}
                  </Badge>
                  <Button
                    size="sm"
                    onClick={() => {
                      handleAddToPlan(inspectedRecipe.id);
                      setInspectedRecipe(null);
                    }}
                    className="gap-1.5"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Add to This Week&apos;s Plan
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function RecipeExplorerSection2() {
  const [servings, setServings] = useState(2);
  const [aiSubEnabled, setAiSubEnabled] = useState(false);
  const [checkedIngs, setCheckedIngs] = useState<string[]>(["ing-1"]);
  const [userRating, setUserRating] = useState(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);

  const ingredients = [
    {
      id: "ing-1",
      name: "Pasture-Raised Chicken Breast Cutlets",
      aiSwap: "Pasture-Raised Chicken Breast Cutlets",
      baseAmount: 6,
      unit: "oz",
    },
    {
      id: "ing-2",
      name: "Whole-Wheat Bronze-Die Orzo Pasta",
      aiSwap: "Lupini Bean & Chickpea Low-Carb Orzo (-18g net carbs)",
      baseAmount: 0.5,
      unit: "cup",
    },
    {
      id: "ing-3",
      name: "Organic Baby Spinach & Fresh Dill",
      aiSwap: "Organic Baby Spinach & Fresh Dill",
      baseAmount: 1.5,
      unit: "cups",
    },
    {
      id: "ing-4",
      name: "Crumbled Sheep's Milk Feta",
      aiSwap: "Dairy-Free Almond Ricotta Crumbles",
      baseAmount: 1,
      unit: "oz",
    },
    {
      id: "ing-5",
      name: "Cold-Pressed Extra Virgin Olive Oil & Lemon Juice",
      aiSwap: "Cold-Pressed Extra Virgin Olive Oil & Lemon Juice",
      baseAmount: 1,
      unit: "tbsp",
    },
  ];

  const steps = [
    {
      title: "Herb-Sear Chicken Cutlets",
      duration: "6 mins",
      detail: "Season chicken with dried oregano, garlic powder, and sea salt. Sear in olive oil 3 minutes per side until golden.",
    },
    {
      title: "Toast Orzo & Aromatics",
      duration: "4 mins",
      detail: "In the same skillet, sauté minced shallots, garlic, and dry orzo for 90 seconds to build nutty depth.",
    },
    {
      title: "Simmer in Lemon Bone Broth",
      duration: "8 mins",
      detail: "Deglaze with Meyer lemon juice and rich chicken bone broth; simmer uncovered until tender and velvety.",
    },
    {
      title: "Fold Greens & Plate",
      duration: "2 mins",
      detail: "Wilt baby spinach and fresh dill into the warm skillet, return chicken on top, and garnish with feta.",
    },
  ];

  const toggleIngredient = (id: string) => {
    setCheckedIngs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col gap-6 w-full">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <img
            src="/images/ui-prototype/1284351.jpg"
            alt="Interactive Recipe Preparation"
            className="h-20 w-24 rounded-xl object-cover shrink-0 border border-border"
          />
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <ChefHat className="h-3.5 w-3.5" />
              Interactive Recipe Preparation &amp; Substitution Inspector
            </div>
            <h2 className="text-xl font-heading font-bold text-foreground mt-0.5">
              Mediterranean Herb-Crusted Chicken &amp; Lemon Orzo Skillet
            </h2>
            <div className="mt-2">
              <MacroBadgeGroup
                calories={Math.round(285 * servings)}
                protein={Math.round(25 * servings)}
                carbs={Math.round(21 * servings)}
                fat={Math.round(10 * servings)}
                size="sm"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-xl border border-border bg-background p-1.5">
            <span className="text-xs font-medium text-muted-foreground px-2 flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-primary" />
              Servings:
            </span>
            {[1, 2, 4, 6].map((count) => (
              <Button
                key={count}
                size="sm"
                variant={servings === count ? "default" : "ghost"}
                className="h-7 px-2.5 text-xs"
                onClick={() => setServings(count)}
              >
                {count}x
              </Button>
            ))}
          </div>

          <Button
            variant={aiSubEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => setAiSubEnabled((prev) => !prev)}
            className="gap-1.5 text-xs h-9"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            {aiSubEnabled ? "AI Low-Carb Orzo Swap Active" : "Preview AI Low-Carb Swap"}
          </Button>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-heading font-semibold text-foreground">
              Scaled Ingredients ({servings} {servings === 1 ? "Serving" : "Servings"})
            </h3>
            <Badge variant="secondary" className="text-xs">
              Click to check off prep
            </Badge>
          </div>

          <div className="divide-y divide-border rounded-xl border border-border bg-background/50">
            {ingredients.map((ing) => {
              const isChecked = checkedIngs.includes(ing.id);
              const displayName =
                aiSubEnabled && ing.aiSwap ? ing.aiSwap : ing.name;
              return (
                <label
                  key={ing.id}
                  className="flex items-center justify-between gap-3 p-3 cursor-pointer hover:bg-muted/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={() => toggleIngredient(ing.id)}
                    />
                    <span
                      className={`text-xs sm:text-sm font-medium ${
                        isChecked
                          ? "line-through text-muted-foreground"
                          : "text-foreground"
                      }`}
                    >
                      {displayName}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-primary shrink-0">
                    {(ing.baseAmount * servings).toFixed(ing.unit === "oz" ? 0 : 1)}{" "}
                    {ing.unit}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-heading font-semibold text-foreground">
              Step-by-Step Chef Guided Instructions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {steps.map((st, idx) => (
                <div
                  key={st.title}
                  className="rounded-xl border border-border bg-background/60 p-3.5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <Badge className="bg-primary text-primary-foreground text-xs">
                      Step {idx + 1}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{st.duration}</span>
                  </div>
                  <p className="text-xs font-semibold text-foreground">{st.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-secondary/40 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/ui-prototype/1284351.jpg"
                alt="Fresh Culinary Herbs"
                className="h-11 w-11 rounded-lg object-cover border border-border"
              />
              <div>
                <span className="text-xs font-semibold text-foreground block">
                  Cooked this meal? Rate it to train your AI palate
                </span>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setUserRating(star);
                        setRatingSubmitted(true);
                      }}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= userRating
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Badge variant="outline" className="text-xs gap-1.5 bg-card">
              {ratingSubmitted ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" /> Rated {userRating}/5 — AI Taste Updated
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> Click stars to rate
                </>
              )}
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function RecipeExplorer() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-6 lg:gap-8 w-full min-w-0">
        <RecipeExplorerSection0 />
        <RecipeExplorerSection1 />
        <RecipeExplorerSection2 />
      </div>
    </div>
  );
}
