// Set VITE_API_URL (e.g. https://my-api.example.com) when the API is hosted elsewhere.
const BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options) {
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, options);
  } catch {
    throw new Error("Cannot reach the server. Is the API running on port 5000?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const searchGames = (q) => request(`/games/search?q=${encodeURIComponent(q)}`);
export const getRecommendations = (id) => request(`/games/${id}/recommendations`);
export const getHardware = () => request("/hardware");
export const getHistory = () => request("/compatibility/history");
export const checkCompatibility = (body) =>
  request("/compatibility", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
