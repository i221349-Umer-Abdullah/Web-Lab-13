import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useState } from 'react';
import recipesData from './data/recipes';
import Home from './pages/Home';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import MealPlan from './components/MealPlan';

function App() {
  const [recipes, setRecipes] = useState(recipesData);

  const [mealPlan, setMealPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mealPlan')) || [];
    } catch {
      return [];
    }
  });

  const addToMealPlan = (recipe) => {
    if (mealPlan.find((r) => r.id === recipe.id)) return;
    const updated = [...mealPlan, recipe];
    setMealPlan(updated);
    localStorage.setItem('mealPlan', JSON.stringify(updated));
  };

  const removeFromMealPlan = (id) => {
    const updated = mealPlan.filter((r) => r.id !== id);
    setMealPlan(updated);
    localStorage.setItem('mealPlan', JSON.stringify(updated));
  };

  const addReview = (recipeId, review) => {
    setRecipes((prev) =>
      prev.map((r) =>
        r.id === recipeId
          ? { ...r, reviews: [...r.reviews, { ...review, id: r.reviews.length + 1 }] }
          : r
      )
    );
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="nav-brand">Recipe Book</div>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/recipes">Recipes</NavLink>
          <NavLink to="/meal-plan">
            Meal Plan <span className="badge">{mealPlan.length}</span>
          </NavLink>
        </div>
      </nav>
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                recipes={recipes}
                addToMealPlan={addToMealPlan}
                mealPlan={mealPlan}
              />
            }
          />
          <Route
            path="/recipes"
            element={
              <RecipeList
                recipes={recipes}
                addToMealPlan={addToMealPlan}
                mealPlan={mealPlan}
              />
            }
          />
          <Route
            path="/recipes/:id"
            element={
              <RecipeDetail
                recipes={recipes}
                addToMealPlan={addToMealPlan}
                removeFromMealPlan={removeFromMealPlan}
                mealPlan={mealPlan}
                addReview={addReview}
              />
            }
          />
          <Route
            path="/meal-plan"
            element={
              <MealPlan
                mealPlan={mealPlan}
                removeFromMealPlan={removeFromMealPlan}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
