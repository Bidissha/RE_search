import { useState } from "react";
import { searchPapers } from "../services/api.js";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSearch() {
    const trimmedQuery = query.trim();

    // Validate the input
    if (trimmedQuery.length < 2) {
      setError("Please enter at least 2 characters.");
      setResult(null);
      return;
    }

    // Prevent duplicate searches
    if (loading) return;

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const data = await searchPapers(trimmedQuery);
      setResult(data);
    } catch (err) {
      console.error("Search error:", err);
      setError(
        err.message || "Unable to connect to the server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setQuery("");
    setError("");
    setResult(null);
  }

  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter your research topic..."
          value={query}
          maxLength={500}
          disabled={loading}
          onChange={(event) => {
            setQuery(event.target.value);
            setError("");
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>

        <button
          type="button"
          onClick={handleClear}
          disabled={loading && !query}
        >
          Clear
        </button>
      </div>

      {error && <p className="search-error">{error}</p>}

      {loading && (
        <p className="search-hint">Finding relevant research papers...</p>
      )}

      {result && (
        <div className="search-result">
          <h3>Search Results</h3>

          <p>
            <strong>Query:</strong> {result.query}
          </p>

          <p>{result.message}</p>

          <p>
            <strong>Total papers found:</strong> {result.total_results}
          </p>

          {result.recommendations?.length > 0 ? (
            result.recommendations.map((paper, index) => (
              <div className="paper-card" key={`${paper.title}-${index}`}>
                <h3>
                  {index + 1}. {paper.title}
                </h3>

                <p>{paper.summary}</p>

                <p>
                  <strong>Published:</strong> {paper.published_date}
                </p>

                <p>
                  <strong>Similarity:</strong>{" "}
                  {(paper.similarity * 100).toFixed(2)}%
                </p>
              </div>
            ))
          ) : (
            <p>No matching papers found. Try a different research topic.</p>
          )}
        </div>
      )}

      <p className="search-hint">
        Enter a topic, research area, or technical keyword.
      </p>
    </div>
  );
}

export default SearchBar;
