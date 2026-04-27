import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useState } from 'react';
import CharacterList from './components/CharacterList';
import CharacterDetail from './components/CharacterDetail';
import Classes from './pages/Classes';
import FavoritesCharacters from './components/FavoritesCharacters';

function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pokeFavorites')) || [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (pokemon) => {
    const exists = favorites.find((f) => f.id === pokemon.id);
    const updated = exists
      ? favorites.filter((f) => f.id !== pokemon.id)
      : [...favorites, pokemon];
    setFavorites(updated);
    localStorage.setItem('pokeFavorites', JSON.stringify(updated));
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="nav-brand">PokeExplorer</div>
        <div className="nav-links">
          <NavLink to="/">Characters</NavLink>
          <NavLink to="/classes">Types</NavLink>
          <NavLink to="/favorites">
            Favorites <span className="badge">{favorites.length}</span>
          </NavLink>
        </div>
      </nav>
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <CharacterList
                toggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />
            }
          />
          <Route
            path="/character/:id"
            element={
              <CharacterDetail
                toggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />
            }
          />
          <Route path="/classes" element={<Classes />} />
          <Route
            path="/favorites"
            element={
              <FavoritesCharacters
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
