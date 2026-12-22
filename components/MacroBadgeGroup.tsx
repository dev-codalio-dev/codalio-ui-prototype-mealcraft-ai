import { Flame, Beef, Wheat, Droplets } from "lucide-react";
import { Badge } from "./ui/badge";

export default function MacroBadgeGroup({
  calories,
  protein,
  carbs,
  fat,
  size = "default",
  className = "",
}: {
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  size?: "sm" | "default";
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className || ""}`}>
    {calories !== undefined && (
    <Badge
    variant="secondary"
    className={`font-medium bg-secondary text-secondary-foreground border border-border/60 ${
    size === "sm" ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"
    }`}
    >
    <Flame className="w-3 h-3 mr-1 text-amber-600 dark:text-amber-400 shrink-0" />
    {calories} kcal
    </Badge>
    )}
    {protein !== undefined && (
    <Badge
    variant="secondary"
    className={`font-medium bg-accent text-accent-foreground border border-primary/15 ${
    size === "sm" ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"
    }`}
    >
    <Beef className="w-3 h-3 mr-1 text-primary shrink-0" />
    {protein}g P
    </Badge>
    )}
    {carbs !== undefined && (
    <Badge
    variant="secondary"
    className={`font-medium bg-secondary text-secondary-foreground border border-border/60 ${
    size === "sm" ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"
    }`}
    >
    <Wheat className="w-3 h-3 mr-1 text-amber-700 dark:text-amber-300 shrink-0" />
    {carbs}g C
    </Badge>
    )}
    {fat !== undefined && (
    <Badge
    variant="secondary"
    className={`font-medium bg-secondary text-secondary-foreground border border-border/60 ${
    size === "sm" ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"
    }`}
    >
    <Droplets className="w-3 h-3 mr-1 text-emerald-700 dark:text-emerald-400 shrink-0" />
    {fat}g F
    </Badge>
    )}
    </div>
  );
}

export { MacroBadgeGroup };
