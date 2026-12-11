import { useState } from "react";
import { searchPapers } from "../services/api.js";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSearch() {
    if (!query.trim()) {
      setError("Please enter a research topic before searching.");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const data = await searchPapers(query.trim());
      setResult(data);
    } catch (err) {
      setError("Unable to connect to the server. Please try again.");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter your research topic..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setError("");
          }}
        />

        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="search-error">{error}</p>}

      {result && (
        <div className="search-result">
          <h3>Backend Response</h3>
          <p>
            <strong>Status:</strong> {result.status}
          </p>
          <p>
            <strong>Query:</strong> {result.query}
          </p>
          <p>{result.message}</p>
        </div>
      )}

      <p className="search-hint">
        Enter a topic, research area, or technical keyword.
      </p>
    </div>
  );
}

export default SearchBar;
