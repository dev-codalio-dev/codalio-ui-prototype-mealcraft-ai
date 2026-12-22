import { useState, useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  UtensilsCrossed,
  Sparkles,
  ShoppingBasket,
  Flame,
  SlidersHorizontal,
  Sun,
  Moon,
  Leaf,
  Wand2,
} from "lucide-react";
import QuickMealSwapModal from "./QuickMealSwapModal";
import React from "react";
import { Button } from "./ui/button";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./ui/sidebar";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/meal-plan", label: "Weekly Plan", icon: CalendarDays },
  { to: "/recipes", label: "Recipes", icon: UtensilsCrossed },
  { to: "/ai-chef", label: "AI Chef", icon: Sparkles },
  { to: "/grocery-list", label: "Grocery List", icon: ShoppingBasket },
  { to: "/nutrition", label: "Nutrition", icon: Flame },
  { to: "/settings", label: "Settings", icon: SlidersHorizontal },
];

const MOBILE_TABS = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/meal-plan", label: "Plan", icon: CalendarDays },
  { to: "/grocery-list", label: "Grocery", icon: ShoppingBasket },
  { to: "/ai-chef", label: "AI Chef", icon: Sparkles },
  { to: "/recipes", label: "Recipes", icon: UtensilsCrossed },
];

export default function Layout({ children }: { children?: React.ReactNode }) {
  const location = useLocation();
  const [isDark, setIsDark] = useState(false);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [lastSwappedToast, setLastSwappedToast] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("ai-meal-planner-theme");
    const shouldBeDark = saved === "dark";
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("ai-meal-planner-theme", next ? "dark" : "light");
  };

  const currentNav =
    NAV_ITEMS.find((item) => item.to === location.pathname) || NAV_ITEMS[0];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <Sidebar className="border-r border-sidebar-border bg-sidebar">
          <SidebarHeader className="h-16 px-4 flex flex-row items-center gap-3 border-b border-sidebar-border">
            <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm shrink-0">
              <Leaf className="h-5 w-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-semibold text-base text-sidebar-foreground leading-tight truncate">
                AI Meal Planner
              </span>
              <span className="text-xs text-muted-foreground truncate">
                Smart Kitchen Studio
              </span>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-2 py-4">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = location.pathname === item.to;
                    return (
                      <SidebarMenuItem key={item.to}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          className="h-10 px-3 rounded-lg"
                        >
                          <NavLink
                            to={item.to}
                            className={`flex items-center gap-3 whitespace-nowrap text-sm font-medium transition-colors ${
                              isActive
                                ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                                : "text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                            }`}
                          >
                            <item.icon className="h-4 w-4 shrink-0" />
                            <span>{item.label}</span>
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4 border-t border-sidebar-border">
            <div className="rounded-xl bg-accent/60 p-3.5 flex flex-col gap-2 border border-primary/15">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Quick AI Meal Swap</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Craving something else tonight? Swap any meal while locking macros.
              </p>
              <Button
                size="sm"
                className="w-full text-xs h-8 mt-0.5"
                onClick={() => setSwapModalOpen(true)}
              >
                <Wand2 className="h-3.5 w-3.5 mr-1.5" />
                Swap Tonight's Meal
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col flex-1 min-w-0 bg-background">
          <header className="sticky top-0 z-30 h-16 border-b border-border bg-card/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <h1 className="text-lg font-heading font-semibold text-foreground truncate">
                {currentNav.label}
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              {lastSwappedToast && (
                <span className="hidden lg:inline-flex items-center gap-1.5 text-xs bg-accent text-accent-foreground px-3 py-1.5 rounded-full font-medium">
                  <Sparkles className="h-3 w-3 text-primary" />
                  Swapped in: {lastSwappedToast}
                </span>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSwapModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs"
              >
                <Wand2 className="h-3.5 w-3.5 text-primary" />
                <span>Quick Swap</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
            </div>
          </header>

          <main className="flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-24 md:pb-8">
            {children ?? <Outlet />}
          </main>
        </SidebarInset>

        {/* Floating Quick Action Button on Mobile */}
        <button
          type="button"
          onClick={() => setSwapModalOpen(true)}
          aria-label="Quick AI Meal Swap"
          className="md:hidden fixed right-4 bottom-20 z-40 h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:opacity-95 transition-opacity"
        >
          <Wand2 className="h-5 w-5" />
        </button>

        {/* Mobile Bottom Tab Bar */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 border-t border-border bg-card/95 backdrop-blur-md flex items-center justify-around px-2">
          {MOBILE_TABS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center justify-center gap-1 py-1 px-2 rounded-lg text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <QuickMealSwapModal
          open={swapModalOpen}
          onOpenChange={setSwapModalOpen}
          currentMealTitle="Herb-Crusted Wild Salmon & Quinoa"
          slotLabel="Tonight's Dinner"
          onSelectSwap={(meal) => {
            setLastSwappedToast(meal.title);
            window.setTimeout(() => setLastSwappedToast(null), 5000);
          }}
        />
      </div>
    </SidebarProvider>
  );
}
