import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Recommendations from "./pages/Recommendations";
import Compatibility from "./pages/Compatibility";
import Footer from "./components/Footer";
import "./App.css";

function Home() {
  return (
    <div className="app">
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <span className="tag">GAME DISCOVERY &amp; PC CHECKER</span>
          <h1>
            FIND YOUR NEXT <span>FAVORITE GAME</span>
          </h1>
          <p>
            Discover games similar to your favorites and check whether your PC
            can run them.
          </p>
          <div className="hero-buttons">
            <Link to="/recommendations" className="primary-btn">
              Explore Games
            </Link>
            <Link to="/compatibility" className="secondary-btn">
              Check My PC
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-icon">🎮</div>
            <h2>
              GAME<span>MATCH</span>
            </h2>
            <p>PLAY SMARTER</p>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-heading">
          <span>FEATURES</span>
          <h2>Everything you need to pick your next game</h2>
          <p>Two simple tools, built for PC gamers.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🧭</div>
            <h3>Game Recommendations</h3>
            <p>
              Search any game and get a ranked list of similar titles, scored by
              genre, tags, game mode and perspective.
            </p>
            <Link to="/recommendations">Explore Now →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🖥️</div>
            <h3>PC Compatibility</h3>
            <p>
              Choose your CPU, GPU and RAM to see whether your PC meets a
              game's minimum or recommended requirements.
            </p>
            <Link to="/compatibility">Check Your PC →</Link>
          </div>
        </div>
      </section>

      <section className="about">
        <span>HOW IT WORKS</span>
        <h2>Smart matching, simple checks</h2>
        <p>
          Game data comes from the RAWG API and is cached in MySQL. Recommendations
          are ranked by a similarity score out of 100 (genres 30, tags 40, mode 15,
          perspective 15). Compatibility compares your hardware against each game's
          PC requirements.
        </p>
      </section>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/compatibility" element={<Compatibility />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
