const BASE = "https://real-time-chat-backend-2-dw7c.onrender.com";

async function apiJSON(path, body) {
  const res = await fetch(BASE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.error || "Request failed");
  }

  return data;
}

export function loginUser(username, password) {
  return apiJSON("/auth/login", { username, password });
}

export function registerUser(username, password, email) {
  return apiJSON("/auth/register", { username, password, email });
}

export async function fetchRooms() {
  const res = await fetch(BASE + "/rooms");
  return await res.json();
}
