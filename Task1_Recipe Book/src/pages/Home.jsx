import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';

function Home({ recipes, addToMealPlan, mealPlan }) {
  const featuredRecipes = recipes.slice(0, 3);

  return (
    <div className="home-page">
      <div className="hero">
        <h1>Welcome to Recipe Book</h1>
        <p>Discover amazing recipes from around the world</p>
        <Link to="/recipes" className="explore-btn">
          Explore All Recipes
        </Link>
      </div>

      <section className="featured-section">
        <h2>Featured Recipes</h2>
        <div className="recipe-grid">
          {featuredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              addToMealPlan={addToMealPlan}
              isInMealPlan={mealPlan.some((r) => r.id === recipe.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
