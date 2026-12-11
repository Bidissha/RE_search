const API_BASE_URL = "http://127.0.0.1:8000";

export async function searchPapers(query) {
  const response = await fetch(`${API_BASE_URL}/api/v1/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
    }),
  });

  if (!response.ok) {
    throw new Error("Search request failed");
  }

  const data = await response.json();

  return data;
}
