import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GamePicker from "../components/GamePicker";
import { getHardware, getHistory, checkCompatibility } from "../api";

const STATUS = {
  recommended: { text: "Recommended Requirements Met", color: "#22c55e" },
  minimum: { text: "Minimum Requirements Met", color: "#eab308" },
  "not-compatible": { text: "Below Minimum Requirements", color: "#ef4444" },
  uncertain: { text: "Could Not Fully Verify", color: "#60a5fa" },
  "no-data": { text: "No PC Requirements Available", color: "#9ca3af" },
};

function Verdict({ passed }) {
  if (passed === null) return <strong style={{ color: "#9ca3af" }}>UNKNOWN</strong>;
  return <strong style={{ color: passed ? "#22c55e" : "#ef4444" }}>{passed ? "PASS" : "FAIL"}</strong>;
}

function LevelTable({ title, level }) {
  if (!level) return <><h3>{title}</h3><p className="compat-note">Not listed for this game.</p></>;
  const rows = [["Processor", level.cpu], ["Graphics Card", level.gpu], ["RAM", level.ram]];
  return (
    <>
      <h3>{title}</h3>
      {rows.map(([label, part]) => (
        <div className="compat-check-row" key={label}>
          <span>{label}<small className="req-text"> {part.required ?? "not specified"}</small></span>
          <Verdict passed={part.passed} />
        </div>
      ))}
    </>
  );
}

function Compatibility() {
  const [hardware, setHardware] = useState({ cpus: [], gpus: [] });
  const [history, setHistory] = useState([]);
  const [game, setGame] = useState(null);
  const [cpuId, setCpuId] = useState("");
  const [gpuId, setGpuId] = useState("");
  const [ram, setRam] = useState("8");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getHardware(), getHistory()])
      .then(([hw, hist]) => {
        setHardware(hw);
        setHistory(hist);
        setCpuId(String(hw.cpus[0]?.id ?? ""));
        setGpuId(String(hw.gpus[0]?.id ?? ""));
      })
      .catch((err) => setError(err.message));
  }, []);

  async function handleCheck() {
    setLoading(true);
    setError("");
    try {
      setResult(await checkCompatibility({ gameId: game.id, cpuId: Number(cpuId), gpuId: Number(gpuId), ramGb: Number(ram) }));
      setHistory(await getHistory());
    } catch (err) {
      setResult(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const ready = game && cpuId && gpuId && Number(ram) >= 1 && !loading;
  const clear = () => setResult(null);

  return (
    <div className="compat-page">
      <Navbar />
      <main className="compat-container">
        <div className="compat-heading">
          <p className="compat-label">HARDWARE ANALYSIS</p>
          <h1>PC COMPATIBILITY CHECKER</h1>
          <p>Find out whether your PC can handle your favorite games.</p>
        </div>

        <section className="compat-form">
          <div className="compat-field">
            <GamePicker label="Search Game" onSelect={(g) => { setGame(g); clear(); }} />
            {game && <p className="picked">Selected: <strong>{game.name}</strong></p>}
          </div>

          <div className="compat-field">
            <label htmlFor="cpu">Processor (CPU)</label>
            <select id="cpu" value={cpuId} onChange={(e) => { setCpuId(e.target.value); clear(); }}>
              {hardware.cpus.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="compat-field">
            <label htmlFor="gpu">Graphics Card (GPU)</label>
            <select id="gpu" value={gpuId} onChange={(e) => { setGpuId(e.target.value); clear(); }}>
              {hardware.gpus.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </div>

          <div className="compat-field">
            <label htmlFor="ram">Installed RAM (GB)</label>
            <input id="ram" type="number" min="1" max="1024" value={ram}
              onChange={(e) => { setRam(e.target.value); clear(); }} />
          </div>

          <button className="compat-button" onClick={handleCheck} disabled={!ready}>
            {loading ? "CHECKING…" : game ? "CHECK COMPATIBILITY" : "SELECT A GAME FIRST"}
          </button>
          {error && <p className="form-error">{error}</p>}
        </section>

        {result && (
          <section className="compat-result">
            <p className="compat-label">ANALYSIS RESULT</p>
            <h2 style={{ color: STATUS[result.status].color }}>{STATUS[result.status].text}</h2>
            <p className="compat-game-name">{result.game.name}</p>

            <div className="compat-summary">
              <p><strong>CPU:</strong> {result.hardware.cpu}</p>
              <p><strong>GPU:</strong> {result.hardware.gpu}</p>
              <p><strong>RAM:</strong> {result.hardware.ramGb} GB</p>
            </div>

            {result.status === "no-data" ? (
              <p className="compat-note">RAWG has no PC system requirements for this game, so it can't be checked.</p>
            ) : (
              <>
                <LevelTable title="Minimum Requirements" level={result.minimum} />
                <LevelTable title="Recommended Requirements" level={result.recommended} />
              </>
            )}

            <p className="compat-note">
              CPU/GPU are compared using approximate benchmark scores. UNKNOWN means the requirement
              names a part that isn't in our hardware list. This is an estimate, not a guarantee of FPS.
            </p>
          </section>
        )}

        {history.length > 0 && (
          <section className="compat-result">
            <p className="compat-label">RECENT CHECKS</p>
            {history.map((h) => (
              <div className="compat-check-row" key={h.id}>
                <span>{h.game_name}<small className="req-text"> {h.cpu_name} · {h.gpu_name} · {h.ram_gb} GB</small></span>
                <strong style={{ color: STATUS[h.status]?.color }}>{h.status}</strong>
              </div>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Compatibility;
