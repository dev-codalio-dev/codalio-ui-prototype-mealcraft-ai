import { Heart, Star, Clock, Sparkles, Plus } from "lucide-react";
import MacroBadgeGroup from "./MacroBadgeGroup";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";

export default function RecipeCard({
  id,
  title,
  image,
  prepTime = "20 min",
  calories,
  protein,
  carbs,
  fat,
  rating = 4.8,
  aiMatchScore = 96,
  tags = [],
  isFavorite = false,
  addedToPlan = false,
  onToggleFavorite,
  onAddToPlan,
  onInspect,
}: {
  id: string;
  title: string;
  image: string;
  prepTime?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  rating?: number;
  aiMatchScore?: number;
  tags?: string[];
  isFavorite?: boolean;
  addedToPlan?: boolean;
  onToggleFavorite?: (id: string) => void;
  onAddToPlan?: (id: string) => void;
  onInspect?: (id: string) => void;
}) {
  return (
    <Card className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full">
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
    <img
    src={image}
    alt={title}
    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />

    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
    {aiMatchScore ? (
    <Badge className="bg-primary text-primary-foreground border-0 shadow-sm text-xs font-semibold gap-1">
    <Sparkles className="h-3 w-3" />
    {aiMatchScore}% AI Match
    </Badge>
    ) : (
    <span />
    )}
    {onToggleFavorite && (
    <button
    type="button"
    onClick={(e) => {
    e.stopPropagation();
    onToggleFavorite(id);
    }}
    aria-label="Save recipe"
    className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70 flex items-center justify-center transition-colors"
    >
    <Heart
    className={`h-4 w-4 ${
    isFavorite ? "fill-red-500 text-red-500" : "text-white"
    }`}
    />
    </button>
    )}
    </div>

    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
    <div>
    <div className="flex items-center gap-2 text-xs text-white/90 mb-0.5">
    <span className="flex items-center gap-1">
    <Clock className="h-3 w-3" /> {prepTime}
    </span>
    {rating !== undefined && (
    <span className="flex items-center gap-1">
    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
    {rating.toFixed(1)}
    </span>
    )}
    </div>
    <h3 className="text-base font-heading font-semibold text-white leading-snug line-clamp-1">
    {title}
    </h3>
    </div>
    </div>
    </div>

    <CardContent className="p-4 flex-1 flex flex-col gap-3">
    {tags && tags.length > 0 && (
    <div className="flex flex-wrap gap-1.5">
    {tags.map((tag) => (
    <span
    key={tag}
    className="text-xs px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-medium"
    >
    {tag}
    </span>
    ))}
    </div>
    )}

    <MacroBadgeGroup
    calories={calories}
    protein={protein}
    carbs={carbs}
    fat={fat}
    size="sm"
    />
    </CardContent>

    <CardFooter className="px-4 pb-4 pt-0 flex items-center justify-between gap-2">
    {onInspect && (
    <Button
    variant="outline"
    size="sm"
    className="flex-1 text-xs"
    onClick={() => onInspect(id)}
    >
    View & Scale
    </Button>
    )}
    {onAddToPlan && (
    <Button
    size="sm"
    className="flex-1 text-xs gap-1"
    onClick={() => onAddToPlan(id)}
    >
    <Plus className="h-3.5 w-3.5" />
    {addedToPlan ? "Added to Week" : "Add to Plan"}
    </Button>
    )}
    </CardFooter>
    </Card>
  );
}

export { RecipeCard };
