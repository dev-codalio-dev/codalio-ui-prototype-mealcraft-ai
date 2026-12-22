
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import WeeklyMealPlan from "./pages/WeeklyMealPlan";
import RecipeExplorer from "./pages/RecipeExplorer";
import AiChefAssistant from "./pages/AiChefAssistant";
import GroceryList from "./pages/GroceryList";
import NutritionTracker from "./pages/NutritionTracker";
import DietarySettings from "./pages/DietarySettings";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/meal-plan" element={<WeeklyMealPlan />} />
      <Route path="/recipes" element={<RecipeExplorer />} />
      <Route path="/ai-chef" element={<AiChefAssistant />} />
      <Route path="/grocery-list" element={<GroceryList />} />
      <Route path="/nutrition" element={<NutritionTracker />} />
      <Route path="/settings" element={<DietarySettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
