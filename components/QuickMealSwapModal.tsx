import { useState } from "react";
import { Sparkles, RefreshCw, Check, Clock, ArrowRightLeft } from "lucide-react";
import MacroBadgeGroup from "./MacroBadgeGroup";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

export default function QuickMealSwapModal({
  open,
  onOpenChange,
  currentMealTitle = "Herb-Crusted Salmon Bowl",
  slotLabel = "Dinner",
  triggerLabel,
  triggerVariant = "outline",
  triggerSize = "sm",
  onSelectSwap,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  currentMealTitle?: string;
  slotLabel?: string;
  triggerLabel?: string;
  triggerVariant?: "default" | "secondary" | "outline" | "ghost";
  triggerSize?: "default" | "sm" | "lg";
  onSelectSwap?: (meal: {
    id: string;
    title: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    prepTime: string;
  }) => void;
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open !== undefined ? open : internalOpen;
  const handleOpenChange = (next: boolean) => {
  setInternalOpen(next);
  if (onOpenChange) onOpenChange(next);
  };

  const defaultPool = [
  {
  id: "swap-1",
  title: "Lemon Za'atar Grilled Chicken & Quinoa",
  calories: 540,
  protein: 46,
  carbs: 42,
  fat: 18,
  prepTime: "20 min",
  matchScore: 98,
  reason: "Matches your high-protein Mediterranean target & uses pantry quinoa.",
  },
  {
  id: "swap-2",
  title: "Seared Cod with Warm Chickpea & Spinach Ragout",
  calories: 510,
  protein: 44,
  carbs: 38,
  fat: 16,
  prepTime: "25 min",
  matchScore: 95,
  reason: "Omega-3 rich swap with 12g dietary fiber and zero dairy.",
  },
  {
  id: "swap-3",
  title: "Crispy Tofu & Edamame Sesame Harvest Bowl",
  calories: 525,
  protein: 38,
  carbs: 48,
  fat: 20,
  prepTime: "18 min",
  matchScore: 92,
  reason: "Plant-forward alternative balanced for evening glycogen recovery.",
  },
  {
  id: "swap-4",
  title: "Chimichurri Flank Steak with Roasted Sweet Potato",
  calories: 560,
  protein: 48,
  carbs: 40,
  fat: 21,
  prepTime: "22 min",
  matchScore: 94,
  reason: "High iron and bioavailable protein with complex slow-release carbs.",
  },
  ];

  const [offset, setOffset] = useState(0);
  const [selectedId, setSelectedId] = useState("swap-1");
  const [swappedSuccess, setSwappedSuccess] = useState<string | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const alternatives = [
  defaultPool[offset % defaultPool.length],
  defaultPool[(offset + 1) % defaultPool.length],
  defaultPool[(offset + 2) % defaultPool.length],
  ];

  const handleShuffle = () => {
  setIsShuffling(true);
  window.setTimeout(() => {
  setOffset((prev) => prev + 1);
  setIsShuffling(false);
  }, 250);
  };

  const handleConfirmSwap = (item: (typeof defaultPool)[0]) => {
  setSwappedSuccess(item.id);
  if (onSelectSwap) {
  onSelectSwap(item);
  }
  window.setTimeout(() => {
  setSwappedSuccess(null);
  handleOpenChange(false);
  }, 450);
  };
  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
    {triggerLabel && (
    <DialogTrigger asChild>
    <Button variant={triggerVariant} size={triggerSize} className="gap-1.5">
    <ArrowRightLeft className="h-3.5 w-3.5" />
    {triggerLabel}
    </Button>
    </DialogTrigger>
    )}
    <DialogContent className="sm:max-w-xl bg-card text-card-foreground border-border">
    <DialogHeader>
    <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider">
    <Sparkles className="h-3.5 w-3.5" />
    AI Macro-Matched Swap
    </div>
    <DialogTitle className="text-xl font-heading text-foreground">
    Swap {currentMealTitle ? `"${currentMealTitle}"` : "Meal Slot"}
    </DialogTitle>
    <DialogDescription className="text-muted-foreground text-sm">
    {slotLabel ? `Replacing ${slotLabel} • ` : ""}All suggestions stay within ±45 kcal and preserve your daily protein goal.
    </DialogDescription>
    </DialogHeader>

    <div className="flex flex-col gap-3 my-2">
    {alternatives.map((item) => {
    const isSelected = selectedId === item.id;
    return (
    <div
    key={item.id}
    onClick={() => setSelectedId(item.id)}
    className={`cursor-pointer rounded-xl border p-3.5 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
    isSelected
    ? "border-primary bg-accent/50 shadow-sm"
    : "border-border bg-background/60 hover:border-primary/40"
    }`}
    >
    <div className="flex flex-col gap-1.5 min-w-0">
    <div className="flex items-center gap-2 flex-wrap">
    <span className="font-semibold text-sm text-foreground">{item.title}</span>
    <Badge className="bg-primary text-primary-foreground text-xs px-2 py-0">
    {item.matchScore}% Match
    </Badge>
    <span className="text-xs text-muted-foreground flex items-center gap-1">
    <Clock className="h-3 w-3" /> {item.prepTime}
    </span>
    </div>
    <p className="text-xs text-muted-foreground">{item.reason}</p>
    <MacroBadgeGroup
    calories={item.calories}
    protein={item.protein}
    carbs={item.carbs}
    fat={item.fat}
    size="sm"
    />
    </div>
    <Button
    size="sm"
    variant={isSelected ? "default" : "outline"}
    className="shrink-0 self-end sm:self-center"
    onClick={(e) => {
    e.stopPropagation();
    handleConfirmSwap(item);
    }}
    >
    {swappedSuccess === item.id ? (
    <>
    <Check className="h-3.5 w-3.5 mr-1" /> Applied
    </>
    ) : (
    "Swap In"
    )}
    </Button>
    </div>
    );
    })}
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-border">
    <Button
    variant="ghost"
    size="sm"
    onClick={handleShuffle}
    className="text-muted-foreground hover:text-foreground gap-1.5"
    >
    <RefreshCw className={`h-3.5 w-3.5 ${isShuffling ? "animate-spin" : ""}`} />
    Generate 3 More Ideas
    </Button>
    <Button variant="outline" size="sm" onClick={() => handleOpenChange(false)}>
    Close
    </Button>
    </div>
    </DialogContent>
    </Dialog>
  );
}

export { QuickMealSwapModal };
