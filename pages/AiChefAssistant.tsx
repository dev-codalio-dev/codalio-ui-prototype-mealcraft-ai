import MacroBadgeGroup from "../components/MacroBadgeGroup";
import { ArrowRightLeft, Check, ChefHat, Clock, Plus, Search, Send, Sparkles, Utensils } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

function AiChefAssistantSection0() {
  const chefImages = [
    "/images/ui-prototype/968657.jpg",
    "/images/ui-prototype/968657.jpg",
    "/images/ui-prototype/968657.jpg",
    "/images/ui-prototype/968657.jpg",
  ];

  const quickPrompts = [
    "Turn chicken, zucchini & feta into a 500-kcal dinner",
    "Dairy-free substitute for heavy cream in pasta",
    "High-protein meal prep lunches for 4 days",
    "Low-FODMAP swap for garlic and onion",
  ];

  type ChatMsg = {
    id: string;
    role: "user" | "assistant";
    timestamp: string;
    text: string;
    recipeCard?: {
      title: string;
      calories: number;
      protein: number;
      carbs: number;
      fat: number;
      image: string;
    };
  };

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "m-1",
      role: "assistant",
      timestamp: "Just now",
      text: "Welcome back! I've analyzed your fridge inventory and tonight's 580-kcal dinner target. Want me to build a 20-minute skillet recipe or swap an ingredient?",
      recipeCard: {
        title: "One-Skillet Lemon Oregano Chicken, Zucchini & Whipped Feta",
        calories: 510,
        protein: 48,
        carbs: 26,
        fat: 22,
        image: chefImages[1],
      },
    },
  ]);

  const [inputVal, setInputVal] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [subFilter, setSubFilter] = useState("");
  const [appliedSubs, setAppliedSubs] = useState<string[]>(["sub-1"]);

  const substitutions = [
    {
      id: "sub-1",
      category: "Dairy-Free",
      original: "Heavy Whipping Cream (1/2 cup)",
      replacement: "Blended Cashew Cream + Bone Broth",
      ratio: "1 : 1",
      macroImpact: "-140 kcal • +5g Protein • 0g Lactose",
    },
    {
      id: "sub-2",
      category: "Dairy-Free",
      original: "Grated Parmesan Cheese (1/4 cup)",
      replacement: "Nutritional Yeast + Crushed Hemp Seeds",
      ratio: "1 : 1",
      macroImpact: "-35 kcal • +6g Complete Protein + B12",
    },
    {
      id: "sub-3",
      category: "Gluten-Free",
      original: "Wheat Couscous or Orzo (1 cup)",
      replacement: "Tri-Color Quinoa or Chickpea Orzo",
      ratio: "1 : 1",
      macroImpact: "+8g Protein • +6g Prebiotic Fiber",
    },
    {
      id: "sub-4",
      category: "Higher Protein",
      original: "Sour Cream or Mayo (1/2 cup)",
      replacement: "Whipped 0% Greek Yogurt + Lemon Zest",
      ratio: "1 : 1",
      macroImpact: "-210 kcal • +14g Protein • -22g Fat",
    },
    {
      id: "sub-5",
      category: "Lower Calorie",
      original: "White Jasmine Rice (1.5 cups)",
      replacement: "50/50 Jasmine & Roasted Cauliflower Rice",
      ratio: "1 : 1",
      macroImpact: "-130 kcal • -28g Net Carbs • High Volume",
    },
  ];

  const handleSendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      timestamp: "Now",
      text: trimmed,
    };
    const aiMsg: ChatMsg = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      timestamp: "Now",
      text: `Here is a custom chef creation tailored to "${trimmed}": Sear diced chicken breast with zucchini ribbons, deglaze with lemon juice and garlic-infused olive oil, and finish with crumbled sheep's milk feta and fresh mint.`,
      recipeCard: {
        title: "Chef Sage Custom: Mediterranean Chicken & Zucchini Ribbon Skillet",
        calories: 495,
        protein: 49,
        carbs: 22,
        fat: 21,
        image: chefImages[2],
      },
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInputVal("");
  };

  const handleSaveToPlan = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const toggleApplySub = (id: string) => {
    setAppliedSubs((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      <Card className="lg:col-span-7 flex flex-col rounded-2xl border border-border bg-card shadow-sm min-h-[540px] justify-between">
        <CardHeader className="border-b border-border pb-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border border-primary/20">
                <AvatarFallback className="bg-primary text-primary-foreground font-heading font-bold">
                  CS
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-heading">
                    Chef Sage AI
                  </CardTitle>
                  <Badge className="bg-primary text-primary-foreground text-xs">
                    Culinary Nutritionist
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Calibrated to your High-Protein Mediterranean (2,150 kcal) profile
                </p>
              </div>
            </div>
            <img
              src="/images/ui-prototype/968657.jpg"
              alt="Kitchen ingredients"
              className="hidden sm:block h-11 w-16 rounded-lg object-cover border border-border"
            />
          </div>
        </CardHeader>

        <CardContent className="p-4 flex-1 flex flex-col gap-4 overflow-y-auto max-h-[420px]">
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSendPrompt(prompt)}
                className="text-xs px-3 py-1.5 rounded-full border border-primary/25 bg-secondary/60 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-2 rounded-2xl p-4 ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground self-end max-w-[85%]"
                    : "bg-secondary/50 text-foreground border border-border self-start w-full"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold opacity-80">
                    {msg.role === "user" ? "You" : "Chef Sage AI"}
                  </span>
                  <span className="text-xs opacity-70">{msg.timestamp}</span>
                </div>
                <p className="text-sm leading-relaxed">{msg.text}</p>

                {msg.recipeCard && (
                  <div className="mt-2 rounded-xl border border-border bg-card p-3.5 text-card-foreground flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={msg.recipeCard.image}
                        alt={msg.recipeCard.title}
                        className="h-16 w-20 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-heading font-semibold text-foreground">
                          {msg.recipeCard.title}
                        </span>
                        <MacroBadgeGroup
                          calories={msg.recipeCard.calories}
                          protein={msg.recipeCard.protein}
                          carbs={msg.recipeCard.carbs}
                          fat={msg.recipeCard.fat}
                          size="sm"
                        />
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant={savedIds.includes(msg.id) ? "secondary" : "default"}
                      onClick={() => handleSaveToPlan(msg.id)}
                      className="shrink-0 text-xs h-8 gap-1"
                    >
                      {savedIds.includes(msg.id) ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-primary" /> Saved to Plan
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Add to Week
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="border-t border-border p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendPrompt(inputVal);
            }}
            className="flex w-full items-center gap-2"
          >
            <Input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask Chef Sage for a custom recipe, macro tweak, or cooking tip..."
              className="bg-background text-sm"
            />
            <Button type="submit" className="gap-1.5 shrink-0">
              <Send className="h-4 w-4" />
              Send
            </Button>
          </form>
        </CardFooter>
      </Card>

      <div className="lg:col-span-5 flex flex-col gap-6">
        <Card className="rounded-2xl border border-border bg-card shadow-sm flex-1">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
              <ArrowRightLeft className="h-3.5 w-3.5" />
              Ratio &amp; Texture Matched
            </div>
            <CardTitle className="text-lg font-heading">
              Instant Ingredient Substitution &amp; Ratio Engine
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Select a dietary target or search any ingredient for exact culinary ratios and macro deltas.
            </p>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={subFilter}
                onChange={(e) => setSubFilter(e.target.value)}
                placeholder="Filter ingredient (e.g. cream, pasta, butter, soy)..."
                className="pl-9 bg-background text-xs h-9"
              />
            </div>

            <Tabs defaultValue="Dairy-Free" className="w-full">
              <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-secondary/70 p-1">
                {["Dairy-Free", "Gluten-Free", "Higher Protein", "Lower Calorie"].map(
                  (cat) => (
                    <TabsTrigger key={cat} value={cat} className="text-xs flex-1">
                      {cat}
                    </TabsTrigger>
                  )
                )}
              </TabsList>

              {["Dairy-Free", "Gluten-Free", "Higher Protein", "Lower Calorie"].map(
                (cat) => (
                  <TabsContent key={cat} value={cat} className="mt-3 flex flex-col gap-2.5">
                    {substitutions
                      .filter(
                        (s) =>
                          (s.category === cat || subFilter.trim() !== "") &&
                          (s.original.toLowerCase().includes(subFilter.toLowerCase()) ||
                            s.replacement.toLowerCase().includes(subFilter.toLowerCase()))
                      )
                      .slice(0, 4)
                      .map((sub) => (
                        <div
                          key={sub.id}
                          className="rounded-xl border border-border bg-background/60 p-3 flex flex-col gap-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-muted-foreground line-through">
                              {sub.original}
                            </span>
                            <Badge variant="secondary" className="text-xs">
                              Ratio {sub.ratio}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                              <ChefHat className="h-3.5 w-3.5 text-primary shrink-0" />
                              {sub.replacement}
                            </span>
                            <Button
                              size="sm"
                              variant={appliedSubs.includes(sub.id) ? "secondary" : "outline"}
                              className="h-7 text-xs px-2.5"
                              onClick={() => toggleApplySub(sub.id)}
                            >
                              {appliedSubs.includes(sub.id) ? "Applied" : "Use Swap"}
                            </Button>
                          </div>
                          <span className="text-xs text-primary font-medium">
                            {sub.macroImpact}
                          </span>
                        </div>
                      ))}
                  </TabsContent>
                )
              )}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function AiChefAssistantSection1() {
  const availableIngredients = [
    "Salmon Fillet",
    "Baby Spinach",
    "Quinoa",
    "Chickpeas",
    "Greek Yogurt",
    "Avocado",
    "Sweet Potato",
    "Eggs",
    "Bell Peppers",
    "Lemon",
  ];

  const pantryImages = [
    "/images/ui-prototype/1867744.jpg",
    "/images/ui-prototype/1867744.jpg",
    "/images/ui-prototype/1867744.jpg",
    "/images/ui-prototype/1867744.jpg",
  ];

  const [selectedPantry, setSelectedPantry] = useState<string[]>([
    "Salmon Fillet",
    "Baby Spinach",
    "Quinoa",
    "Greek Yogurt",
    "Lemon",
  ]);
  const [rotation, setRotation] = useState(0);
  const [queuedIds, setQueuedIds] = useState<string[]>([]);

  const baseRecipes = [
    {
      id: "p-1",
      title: "Crispy Skin Salmon over Lemon-Yogurt Quinoa & Wilted Spinach",
      prepTime: "18 min",
      calories: 565,
      protein: 47,
      carbs: 39,
      fat: 22,
      usedCount: 5,
      image: pantryImages[0],
      description: "Zero shopping required: combines your salmon fillet, quinoa, baby spinach, Greek yogurt, and fresh lemon.",
    },
    {
      id: "p-2",
      title: "Roasted Sweet Potato, Crispy Chickpea & Avocado Power Bowl",
      prepTime: "22 min",
      calories: 510,
      protein: 26,
      carbs: 54,
      fat: 20,
      usedCount: 4,
      image: pantryImages[1],
      description: "Spiced oven-roasted chickpeas and sweet potato cubes topped with poached eggs and lemon-yogurt drizzle.",
    },
    {
      id: "p-3",
      title: "Mediterranean Bell Pepper, Spinach & Egg Shakshuka Skillet",
      prepTime: "16 min",
      calories: 440,
      protein: 32,
      carbs: 28,
      fat: 21,
      usedCount: 4,
      image: pantryImages[2],
      description: "Charred bell peppers and baby spinach simmered with cumin and paprika, topped with pasture-raised eggs.",
    },
    {
      id: "p-4",
      title: "Warm Quinoa, Flaked Salmon & Charred Pepper Harvest Salad",
      prepTime: "15 min",
      calories: 540,
      protein: 45,
      carbs: 42,
      fat: 19,
      usedCount: 5,
      image: pantryImages[3],
      description: "High-protein lunch or dinner bowl tossed in a zesty lemon-herb Greek yogurt vinaigrette.",
    },
  ];

  const toggleIngredient = (ing: string) => {
    setSelectedPantry((prev) =>
      prev.includes(ing) ? prev.filter((i) => i !== ing) : [...prev, ing]
    );
  };

  const handleGenerateFromPantry = () => {
    setRotation((r) => r + 1);
  };

  const generatedRecipes = baseRecipes.map((_, idx) => {
    return baseRecipes[(idx + rotation) % baseRecipes.length];
  });
  return (
    <section className="rounded-2xl border border-border bg-secondary/40 p-6 flex flex-col gap-5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            Zero Food Waste • Pantry Rescue
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground mt-0.5">
            Cook What You Have: Fridge &amp; Pantry Recipe Generator
          </h2>
          <p className="text-xs text-muted-foreground">
            Select the ingredients currently in your kitchen and AI Chef will synthesize high-protein meals using what you already own.
          </p>
        </div>

        <Button
          onClick={handleGenerateFromPantry}
          className="gap-1.5 text-xs h-9"
        >
          <Utensils className="h-3.5 w-3.5" />
          Generate Matches ({selectedPantry.length} Selected)
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {availableIngredients.map((ing) => {
          const active = selectedPantry.includes(ing);
          return (
            <button
              key={ing}
              type="button"
              onClick={() => toggleIngredient(ing)}
              className={`text-xs px-3.5 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
                active
                  ? "bg-primary text-primary-foreground border-primary font-semibold shadow-sm"
                  : "bg-card text-foreground border-border hover:border-primary/50"
              }`}
            >
              {active && <Check className="h-3 w-3" />}
              {ing}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {generatedRecipes.map((rec) => (
          <Card
            key={rec.id}
            className="overflow-hidden border border-border bg-card shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={rec.image}
                  alt={rec.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                  <Badge className="bg-primary text-primary-foreground text-xs border-0">
                    Uses {rec.usedCount} Items
                  </Badge>
                  <span className="text-xs text-white/90 bg-black/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {rec.prepTime}
                  </span>
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <h3 className="text-sm font-heading font-semibold text-white leading-snug line-clamp-1">
                    {rec.title}
                  </h3>
                </div>
              </div>

              <CardContent className="p-3.5 flex flex-col gap-2.5">
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {rec.description}
                </p>
                <MacroBadgeGroup
                  calories={rec.calories}
                  protein={rec.protein}
                  carbs={rec.carbs}
                  fat={rec.fat}
                  size="sm"
                />
              </CardContent>
            </div>

            <div className="px-3.5 pb-3.5">
              <Button
                size="sm"
                variant={queuedIds.includes(rec.id) ? "secondary" : "outline"}
                onClick={() =>
                  setQueuedIds((prev) =>
                    prev.includes(rec.id) ? prev : [...prev, rec.id]
                  )
                }
                className="w-full text-xs h-8 gap-1"
              >
                {queuedIds.includes(rec.id) ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-primary" /> Added to Tonight&apos;s Slot
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" /> Cook Tonight
                  </>
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default function AiChefAssistant() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-6 lg:gap-8 w-full min-w-0">
        <AiChefAssistantSection0 />
        <AiChefAssistantSection1 />
      </div>
    </div>
  );
}
