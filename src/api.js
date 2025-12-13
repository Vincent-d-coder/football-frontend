export const API_URL = import.meta.env.VITE_API_URL;

export async function getPlayers() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function getPlayer(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

export async function createPlayer(player) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(player),
  });
  return res.json();
}

export async function updatePlayer(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deletePlayer(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}
export async function searchLocalPlayers(query) {
  const res = await fetch(`${API_URL}?name_like=${encodeURIComponent(query)}`);
  return res.json();
}
