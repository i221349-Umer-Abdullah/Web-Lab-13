import { Link } from 'react-router-dom';
import RecipeImage from './RecipeImage';

function MealPlan({ mealPlan, removeFromMealPlan }) {
  if (mealPlan.length === 0) {
    return (
      <div className="meal-plan-page">
        <h1>Weekly Meal Plan</h1>
        <div className="empty-state">
          <p>Your meal plan is empty. Start adding recipes!</p>
          <Link to="/recipes" className="browse-btn">
            Browse Recipes
          </Link>
        </div>
      </div>
    );
  }

  const totalPrepTime = mealPlan.reduce((sum, r) => sum + r.prepTime, 0);

  return (
    <div className="meal-plan-page">
      <h1>Weekly Meal Plan</h1>
      <p>
        {mealPlan.length} recipe(s) planned &mdash; Total prep time:{' '}
        {totalPrepTime} min
      </p>
      <div className="meal-plan-grid">
        {mealPlan.map((recipe) => (
          <div key={recipe.id} className="meal-plan-card">
            <RecipeImage
              cuisine={recipe.cuisine}
              style={{ width: 100, height: 100 }}
            />
            <div className="meal-plan-info">
              <h3>{recipe.name}</h3>
              <p>
                {recipe.cuisine} &bull; {recipe.prepTime} min &bull;{' '}
                {recipe.difficulty}
              </p>
              <div className="meal-plan-actions">
                <Link to={`/recipes/${recipe.id}`} className="view-btn">
                  View
                </Link>
                <button
                  onClick={() => removeFromMealPlan(recipe.id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MealPlan;
