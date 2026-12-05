import { useEffect, useState } from "react";
import { searchGames } from "../api";

// Type-ahead game search backed by the RAWG API (via our server)
function GamePicker({ label, onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (query.trim().length < 2) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const found = await searchGames(query.trim());
        if (!cancelled) { setResults(found); setError(""); setOpen(true); }
      } catch (err) {
        if (!cancelled) { setError(err.message); setOpen(false); }
      }
    }, 350);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [query]);

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    if (value.trim().length < 2) { setResults([]); setOpen(false); }
  }

  function choose(game) {
    setQuery(game.name);
    setOpen(false);
    onSelect(game);
  }

  return (
    <div className="picker">
      <label htmlFor="game-search">{label}</label>
      <input
        id="game-search"
        type="text"
        value={query}
        placeholder="Type a game name, e.g. The Witcher 3"
        autoComplete="off"
        onChange={handleChange}
      />
      {error && <p className="form-error">{error}</p>}
      {open && results.length > 0 && (
        <ul className="picker-list">
          {results.map((game) => (
            <li key={game.id} onClick={() => choose(game)}>
              {game.image && <img src={game.image} alt="" />}
              <span>{game.name}</span>
              <small>{game.released?.slice(0, 4)}</small>
            </li>
          ))}
        </ul>
      )}
      {open && results.length === 0 && <p className="picker-empty">No games found.</p>}
    </div>
  );
}

export default GamePicker;
