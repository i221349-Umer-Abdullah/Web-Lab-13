import { Link } from 'react-router-dom';
import RecipeImage from './RecipeImage';

function RecipeCard({ recipe, addToMealPlan, isInMealPlan }) {
  return (
    <div className="recipe-card">
      <RecipeImage cuisine={recipe.cuisine} className="card-image" />

      <div className="card-body">
        <div className="card-meta">
          <span className="cuisine-tag">{recipe.cuisine}</span>
          <span className={`difficulty-tag ${recipe.difficulty.toLowerCase()}`}>
            {recipe.difficulty}
          </span>
        </div>
        <h3>{recipe.name}</h3>
        <p className="card-description">{recipe.description}</p>
        <div className="card-footer">
          <span className="prep-time">{recipe.prepTime} min prep</span>
          <span className="rating">★ {recipe.rating}</span>
        </div>
        <div className="card-actions">
          <Link to={`/recipes/${recipe.id}`} className="view-btn">
            View Recipe
          </Link>
          <button
            onClick={() => addToMealPlan(recipe)}
            disabled={isInMealPlan}
            className={`meal-btn ${isInMealPlan ? 'added' : ''}`}
          >
            {isInMealPlan ? 'In Meal Plan' : 'Add to Plan'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
