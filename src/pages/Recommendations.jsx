import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GamePicker from "../components/GamePicker";
import { getRecommendations } from "../api";

function Recommendations() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSelect(game) {
    setLoading(true);
    setError("");
    try {
      setData(await getRecommendations(game.id));
    } catch (err) {
      setData(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <Navbar />
      <section className="discovery-page">
        <div className="discovery-header">
          <span className="tag">GAME DISCOVERY ENGINE</span>
          <h1>FIND YOUR NEXT <span>ADVENTURE.</span></h1>
          <p>Search for a game you love. We'll find similar games for you.</p>
        </div>

        <div className="game-search">
          <GamePicker label="SEARCH YOUR FAVOURITE GAME" onSelect={handleSelect} />
        </div>

        {loading && <p className="status-msg">Finding similar games…</p>}
        {error && <p className="form-error status-msg">{error}</p>}

        {data && !loading && (
          <>
            <div className="selected-game">
              <h2>Selected Game</h2>
              <h3>{data.selected.name}</h3>
              <p>{data.selected.description || "No description available."}</p>
            </div>

            <div className="results-heading">
              <h2>Similar Games</h2>
              <span>TOP {data.recommendations.length} MATCHES</span>
            </div>

            {data.recommendations.length === 0 && <p className="status-msg">No similar games found.</p>}

            <div className="recommendation-grid">
              {data.recommendations.map((game) => (
                <div className="game-card" key={game.id}>
                  {game.image
                    ? <img src={game.image} alt={game.name} loading="lazy" />
                    : <div className="no-image">No image</div>}
                  <div className="game-info">
                    <h3>{game.name}</h3>
                    <div className="similarity">{game.similarity}% MATCH</div>
                    <p>
                      {game.released ? `Released ${game.released.slice(0, 4)}` : ""}
                      {game.metacritic ? ` · Metacritic ${game.metacritic}` : ""}
                    </p>
                    <div className="game-tags">
                      {game.genres.map((g) => <span key={g.slug}>{g.name}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <Footer />
    </div>
  );
}

export default Recommendations;
