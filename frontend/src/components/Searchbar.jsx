import { useState } from "react";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  function handleSearch() {
    if (!query.trim()) {
      setError("Please enter a research topic before searching.");
      return;
    }

    setError("");
    console.log("Research topic:", query.trim());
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

        <button onClick={handleSearch}>Search</button>
      </div>

      {error && <p className="search-error">{error}</p>}

      <p className="search-hint">
        Enter a topic, research area, or technical keyword.
      </p>
    </div>
  );
}

export default SearchBar;
