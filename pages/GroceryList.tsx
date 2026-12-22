import { Archive, Check, CheckCircle2, PackageCheck, Plus, RefreshCw, ShoppingBasket, Sparkles, Trash2, Users } from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";

function GroceryListSection0() {
  const aisleCategories = [
    "All Aisles",
    "Produce",
    "Proteins & Seafood",
    "Dairy & Plant Milk",
    "Grains & Pantry",
    "Herbs & Spices",
  ];

  const [householdSize, setHouseholdSize] = useState(2);
  const [activeCategory, setActiveCategory] = useState("All Aisles");
  const [customItem, setCustomItem] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [checkedCount, setCheckedCount] = useState(6);
  const [totalCount, setTotalCount] = useState(16);
  const [addedNotification, setAddedNotification] = useState<string | null>(null);

  const handleResync = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setCheckedCount(6);
    }, 400);
  };

  const handleQuickAdd = () => {
    if (!customItem.trim()) return;
    setTotalCount((c) => c + 1);
    setAddedNotification(customItem.trim());
    setCustomItem("");
    window.setTimeout(() => setAddedNotification(null), 3500);
  };
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col gap-4 w-full">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0">
            <ShoppingBasket className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-heading font-bold text-foreground">
                Smart Grocery List
              </h2>
              <Badge className="bg-primary text-primary-foreground text-xs">
                Synced: May 12 – May 18
              </Badge>
              <Badge variant="outline" className="text-xs">
                Est. Total: ${(68.5 * householdSize).toFixed(2)}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Quantities are automatically consolidated across all 21 weekly meals and scaled for your household.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 rounded-xl border border-border bg-background p-1">
            <span className="text-xs font-medium text-muted-foreground px-2 flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-primary" />
              Household:
            </span>
            {[1, 2, 4].map((size) => (
              <Button
                key={size}
                size="sm"
                variant={householdSize === size ? "default" : "ghost"}
                className="h-7 px-2.5 text-xs"
                onClick={() => setHouseholdSize(size)}
              >
                {size} {size === 1 ? "Person" : "People"}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleResync}
            className="gap-1.5 text-xs h-9"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Re-syncing..." : "Re-sync from Meal Plan"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-2 border-t border-border/60">
        <div className="md:col-span-5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Shopping Progress
            </span>
            <span className="text-muted-foreground font-medium">
              {checkedCount} of {totalCount} items in cart ({Math.round((checkedCount / totalCount) * 100)}%)
            </span>
          </div>
          <Progress value={(checkedCount / totalCount) * 100} className="h-2" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleQuickAdd();
          }}
          className="md:col-span-7 flex items-center gap-2"
        >
          <Input
            value={customItem}
            onChange={(e) => setCustomItem(e.target.value)}
            placeholder="Add custom grocery item (e.g. Sparkling water, Almond butter, Paper towels)..."
            className="bg-background text-xs h-9"
          />
          <Button type="submit" size="sm" className="h-9 gap-1.5 shrink-0 text-xs">
            <Plus className="h-3.5 w-3.5" />
            Add Item
          </Button>
        </form>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {aisleCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-background text-foreground border-border hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        {addedNotification && (
          <span className="text-xs text-primary font-medium">
            ✓ Added &quot;{addedNotification}&quot; to Produce &amp; General
          </span>
        )}
      </div>
    </section>
  );
}

function GroceryListSection1() {
  type GroceryRow = {
    id: string;
    name: string;
    quantity: string;
    aisle: string;
    recipeSource: string;
    cost: number;
    checked: boolean;
  };

  const aisles = [
    "Produce",
    "Proteins & Seafood",
    "Dairy & Plant Milk",
    "Grains & Pantry",
  ];

  const initialGrocery: GroceryRow[] = [
    {
      id: "gi-1",
      name: "Wild Alaskan Salmon Fillets",
      quantity: "24 oz (4 fillets)",
      aisle: "Proteins & Seafood",
      recipeSource: "Mon & Thu Dinner",
      cost: 18.5,
      checked: false,
    },
    {
      id: "gi-2",
      name: "Pasture-Raised Chicken Breast",
      quantity: "2.5 lbs",
      aisle: "Proteins & Seafood",
      recipeSource: "Tue Lunch & Wed Dinner",
      cost: 14.0,
      checked: true,
    },
    {
      id: "gi-3",
      name: "Wild-Caught Tiger Prawns",
      quantity: "1 lb peeled",
      aisle: "Proteins & Seafood",
      recipeSource: "Fri Dinner",
      cost: 12.9,
      checked: false,
    },
    {
      id: "gi-4",
      name: "Organic Baby Spinach & Arugula",
      quantity: "2 clamshells (10 oz)",
      aisle: "Produce",
      recipeSource: "4 Meals",
      cost: 6.5,
      checked: false,
    },
    {
      id: "gi-5",
      name: "Hass Avocados",
      quantity: "4 count",
      aisle: "Produce",
      recipeSource: "Breakfast Tartines & Bowls",
      cost: 5.8,
      checked: true,
    },
    {
      id: "gi-6",
      name: "Persian Cucumbers & Cherry Tomatoes",
      quantity: "1 lb each",
      aisle: "Produce",
      recipeSource: "Mediterranean Salads",
      cost: 6.2,
      checked: false,
    },
    {
      id: "gi-7",
      name: "Fresh Asparagus & Broccolini",
      quantity: "2 bunches",
      aisle: "Produce",
      recipeSource: "Salmon & Steak Dinners",
      cost: 7.4,
      checked: false,
    },
    {
      id: "gi-8",
      name: "Strained 0% Greek Yogurt",
      quantity: "32 oz tub",
      aisle: "Dairy & Plant Milk",
      recipeSource: "Parfaits & Tzatziki",
      cost: 6.9,
      checked: false,
    },
    {
      id: "gi-9",
      name: "Sheep's Milk Feta & Halloumi",
      quantity: "8 oz blocks",
      aisle: "Dairy & Plant Milk",
      recipeSource: "Tue & Sat Bowls",
      cost: 9.5,
      checked: true,
    },
    {
      id: "gi-10",
      name: "Pasture-Raised Large Eggs",
      quantity: "1 dozen",
      aisle: "Dairy & Plant Milk",
      recipeSource: "Shakshuka & Tartines",
      cost: 6.4,
      checked: false,
    },
    {
      id: "gi-11",
      name: "Tri-Color Organic Quinoa",
      quantity: "24 oz bag",
      aisle: "Grains & Pantry",
      recipeSource: "3 Power Bowls",
      cost: 5.9,
      checked: true,
    },
    {
      id: "gi-12",
      name: "Cold-Pressed Sesame Tahini & Chickpeas",
      quantity: "1 jar + 2 cans",
      aisle: "Grains & Pantry",
      recipeSource: "Dressings & Curry",
      cost: 8.2,
      checked: false,
    },
  ];

  const [groceryItems, setGroceryItems] = useState<GroceryRow[]>(initialGrocery);
  const [pantryStaples, setPantryStaples] = useState([
    { id: "ps-1", name: "Extra-Virgin Olive Oil (500ml)", aisle: "Grains & Pantry", cost: 11.5 },
    { id: "ps-2", name: "Flaky Sea Salt & Black Peppercorns", aisle: "Grains & Pantry", cost: 4.5 },
    { id: "ps-3", name: "Organic Garlic Bulbs (3 ct)", aisle: "Produce", cost: 2.5 },
    { id: "ps-4", name: "Ground Cumin, Za'atar & Smoked Paprika", aisle: "Grains & Pantry", cost: 5.0 },
    { id: "ps-5", name: "Raw Wildflower Honey", aisle: "Grains & Pantry", cost: 7.5 },
    { id: "ps-6", name: "Unfiltered Apple Cider Vinegar", aisle: "Grains & Pantry", cost: 4.8 },
  ]);

  const handleToggleItem = (id: string) => {
    setGroceryItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleClearChecked = () => {
    setGroceryItems((prev) => prev.filter((item) => !item.checked));
  };

  const handleMoveToPantry = (item: GroceryRow) => {
    setGroceryItems((prev) => prev.filter((i) => i.id !== item.id));
    setPantryStaples((prev) => [
      { id: `ps-${Date.now()}`, name: item.name, aisle: item.aisle, cost: item.cost },
      ...prev,
    ]);
  };

  const handleNeedToBuyStaple = (staple: { id: string; name: string; aisle: string; cost: number }) => {
    setPantryStaples((prev) => prev.filter((s) => s.id !== staple.id));
    setGroceryItems((prev) => [
      {
        id: `gi-${Date.now()}`,
        name: staple.name,
        quantity: "1 restock unit",
        aisle: staple.aisle,
        recipeSource: "Pantry Restock",
        cost: staple.cost,
        checked: false,
      },
      ...prev,
    ]);
  };
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-foreground">
            Aisle-Categorized Checklist ({groceryItems.filter((i) => !i.checked).length} remaining)
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearChecked}
              className="text-xs h-8 gap-1.5"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Hide Checked ({groceryItems.filter((i) => i.checked).length})
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {aisles.map((aisleName) => {
            const itemsInAisle = groceryItems.filter((i) => i.aisle === aisleName);
            if (itemsInAisle.length === 0) return null;

            return (
              <Card
                key={aisleName}
                className="border border-border bg-card rounded-2xl shadow-sm"
              >
                <CardHeader className="pb-2.5 flex flex-row items-center justify-between">
                  <CardTitle className="text-base font-heading">
                    {aisleName}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {itemsInAisle.filter((i) => i.checked).length}/{itemsInAisle.length}
                  </Badge>
                </CardHeader>
                <Separator />
                <CardContent className="p-0 divide-y divide-border">
                  {itemsInAisle.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 flex items-start justify-between gap-3 hover:bg-muted/40 transition-colors"
                    >
                      <label className="flex items-start gap-3 cursor-pointer min-w-0 flex-1">
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => handleToggleItem(item.id)}
                          className="mt-0.5"
                        />
                        <div className="flex flex-col gap-1 min-w-0">
                          <span
                            className={`text-sm font-medium leading-snug ${
                              item.checked
                                ? "line-through text-muted-foreground"
                                : "text-foreground"
                            }`}
                          >
                            {item.name}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs text-primary font-semibold">
                              {item.quantity}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              • Used in: {item.recipeSource}
                            </span>
                          </div>
                        </div>
                      </label>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-xs font-medium text-muted-foreground">
                          ${item.cost.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleMoveToPantry(item)}
                          className="text-xs text-muted-foreground hover:text-primary underline"
                        >
                          Have it
                        </button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-4 flex flex-col gap-4">
        <Card className="rounded-2xl border border-border bg-secondary/40 p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Archive className="h-5 w-5 text-primary" />
              <h3 className="text-base font-heading font-semibold text-foreground">
                Pantry Staples Auto-Excluded
              </h3>
            </div>
            <Badge variant="outline" className="text-xs bg-card">
              {pantryStaples.length} Stocked
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            AI Meal Planner automatically hides staples you keep stocked so your grocery list stays clutter-free. Running low? Move any item back to your cart.
          </p>

          <div className="flex flex-col gap-2">
            {pantryStaples.map((staple) => (
              <div
                key={staple.id}
                className="rounded-xl border border-border bg-card p-3 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <PackageCheck className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-xs font-medium text-foreground truncate">
                    {staple.name}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleNeedToBuyStaple(staple)}
                  className="h-7 text-xs px-2.5 gap-1 shrink-0"
                >
                  <Plus className="h-3 w-3" /> Need to Buy
                </Button>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-accent/70 p-3.5 border border-primary/15 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Smart Ingredient Consolidation</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Your weekly recipes share 82% ingredient overlap, saving an estimated $34.00 in unused produce this week.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default function GroceryList() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col gap-4 w-full min-w-0">
        <GroceryListSection0 />
        <GroceryListSection1 />
      </div>
    </div>
  );
}
