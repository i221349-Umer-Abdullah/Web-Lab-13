import { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import SearchBar from './SearchBar';
import CuisineFilter from './CuisineFilter';
import DifficultyFilter from './DifficultyFilter';

function RecipeList({ recipes, addToMealPlan, mealPlan }) {
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [loading, setLoading] = useState(true);

  // Simulate initial data load
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const cuisines = [...new Set(recipes.map((r) => r.cuisine))];

  let filtered = recipes.filter((r) => {
    const term = search.toLowerCase();
    const matchesSearch =
      r.name.toLowerCase().includes(term) ||
      r.cuisine.toLowerCase().includes(term);
    const matchesCuisine = !cuisine || r.cuisine === cuisine;
    const matchesDifficulty = !difficulty || r.difficulty === difficulty;
    return matchesSearch && matchesCuisine && matchesDifficulty;
  });

  if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'prepTime') {
    filtered = [...filtered].sort((a, b) => a.prepTime - b.prepTime);
  } else if (sortBy === 'name') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="recipe-list-page">
      <h1>All Recipes</h1>

      <div className="filters">
        <SearchBar search={search} onSearch={setSearch} />
        <CuisineFilter
          cuisines={cuisines}
          cuisine={cuisine}
          onCuisineChange={setCuisine}
        />
        <DifficultyFilter
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="">Sort By</option>
          <option value="rating">Highest Rating</option>
          <option value="prepTime">Quickest Prep</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading recipes...</p>
        </div>
      ) : (
        <>
          <p className="results-count">{filtered.length} recipe(s) found</p>
          {filtered.length > 0 ? (
            <div className="recipe-grid">
              {filtered.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  addToMealPlan={addToMealPlan}
                  isInMealPlan={mealPlan.some((r) => r.id === recipe.id)}
                />
              ))}
            </div>
          ) : (
            <p className="no-results">No recipes match your search criteria.</p>
          )}
        </>
      )}
    </div>
  );
}

export default RecipeList;
