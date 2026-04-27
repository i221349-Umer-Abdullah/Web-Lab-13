import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReviewForm from './ReviewForm';
import RecipeImage from './RecipeImage';

function RecipeDetail({
  recipes,
  addToMealPlan,
  removeFromMealPlan,
  mealPlan,
  addReview,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const found = recipes.find((r) => r.id === parseInt(id));
      setRecipe(found || null);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [id, recipes]);

  const isInMealPlan = mealPlan.some((r) => r.id === parseInt(id));

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading recipe...</p>
      </div>
    );
  }

  if (!recipe) {
    return <div className="error">Recipe not found.</div>;
  }

  return (
    <div className="recipe-detail">
      <button onClick={() => navigate(-1)} className="back-btn">
        Back
      </button>

      <div className="recipe-header">
        <RecipeImage
          cuisine={recipe.cuisine}
          className="recipe-image"
        />
        <div className="recipe-info">
          <h1>{recipe.name}</h1>
          <p className="cuisine">{recipe.cuisine} Cuisine</p>
          <p className="description">{recipe.description}</p>
          <div className="meta">
            <span className="badge-time">{recipe.prepTime} min prep</span>
            <span className="badge-difficulty">{recipe.difficulty}</span>
            <span className="badge-rating">★ {recipe.rating}</span>
          </div>
          <button
            onClick={() =>
              isInMealPlan
                ? removeFromMealPlan(recipe.id)
                : addToMealPlan(recipe)
            }
            className={`meal-plan-btn ${isInMealPlan ? 'remove' : 'add'}`}
          >
            {isInMealPlan ? 'Remove from Meal Plan' : 'Add to Meal Plan'}
          </button>
        </div>
      </div>

      <div className="recipe-content">
        <div className="ingredients-section">
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>
        <div className="instructions-section">
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Reviews ({recipe.reviews.length})</h2>
        {recipe.reviews.map((review) => (
          <div key={review.id} className="review-card">
            <strong>{review.user}</strong>
            <span className="review-rating">★ {review.rating} / 5</span>
            <p>{review.comment}</p>
          </div>
        ))}
        <ReviewForm recipeId={recipe.id} addReview={addReview} />
      </div>
    </div>
  );
}

export default RecipeDetail;
