import { Link } from 'react-router-dom';
import CharacterCard from './CharacterCard';

function FavoritesCharacters({ favorites, toggleFavorite }) {
  return (
    <div>
      <h1 className="page-title">Favorite Pokemon</h1>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p>No favorites saved yet.</p>
          <Link to="/" className="browse-link">
            Browse Pokemon
          </Link>
        </div>
      ) : (
        <>
          <p className="results-info">
            {favorites.length} favorite Pokemon saved
          </p>
          <div className="character-grid">
            {favorites.map((pokemon) => (
              <CharacterCard
                key={pokemon.id}
                character={pokemon}
                isFavorite={true}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FavoritesCharacters;
