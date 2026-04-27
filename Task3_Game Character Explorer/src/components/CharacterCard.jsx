import { Link } from 'react-router-dom';

const SPRITE_URL = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

function CharacterCard({ character, isFavorite, onToggleFavorite }) {
  return (
    <div className="character-card">
      <Link to={`/character/${character.id}`}>
        <img
          src={SPRITE_URL(character.id)}
          alt={character.name}
          loading="lazy"
        />
        <div className="card-info">
          <div className="card-id">#{String(character.id).padStart(3, '0')}</div>
          <div className="card-name">{character.name}</div>
          {character.types && (
            <div className="type-badges">
              {character.types.map((t) => (
                <span key={t} className={`type-badge type-${t}`}>
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
      <button
        className={`fav-overlay ${isFavorite ? 'active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          onToggleFavorite(character);
        }}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
}

export default CharacterCard;
