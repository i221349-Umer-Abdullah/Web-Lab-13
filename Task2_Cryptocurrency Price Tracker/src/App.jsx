import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useState } from 'react';
import CryptoList from './components/CryptoList';
import CoinDetail from './components/CoinDetail';
import SettingsForm from './components/SettingsForm';
import FavoriteCoins from './components/FavoriteCoins';

function App() {
  const [preferences, setPreferences] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cryptoPrefs')) || {
        currency: 'usd',
        favorites: [],
      };
    } catch {
      return { currency: 'usd', favorites: [] };
    }
  });

  const updatePreferences = (updated) => {
    setPreferences(updated);
    localStorage.setItem('cryptoPrefs', JSON.stringify(updated));
  };

  const toggleFavorite = (coinId) => {
    const favorites = preferences.favorites.includes(coinId)
      ? preferences.favorites.filter((id) => id !== coinId)
      : [...preferences.favorites, coinId];
    updatePreferences({ ...preferences, favorites });
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="nav-brand">CryptoTracker</div>
        <div className="nav-links">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </div>
      </nav>
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <CryptoList
                currency={preferences.currency}
                favorites={preferences.favorites}
                toggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/coin/:id"
            element={
              <CoinDetail
                currency={preferences.currency}
                favorites={preferences.favorites}
                toggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/settings"
            element={
              <>
                <SettingsForm
                  preferences={preferences}
                  onSave={updatePreferences}
                />
                <FavoriteCoins
                  favorites={preferences.favorites}
                  currency={preferences.currency}
                  toggleFavorite={toggleFavorite}
                />
              </>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
