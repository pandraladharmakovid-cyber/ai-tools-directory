import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);

    if (onSearch) {
      onSearch(value);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (onSearch) {
      onSearch(trimmedQuery);
    }

    const toolsSection =
      document.getElementById("tools");

    if (toolsSection) {
      toolsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  function handleClear() {
    setQuery("");

    if (onSearch) {
      onSearch("");
    }
  }

  return (
    <form
      className="search-bar"
      role="search"
      onSubmit={handleSubmit}
    >
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          type="search"
          name="search"
          value={query}
          onChange={handleChange}
          placeholder="Search AI tools..."
          aria-label="Search AI tools"
          autoComplete="off"
          spellCheck="false"
        />

        {query.length > 0 && (
          <button
            type="button"
            className="search-clear-button"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <button
        type="submit"
        className="search-button"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;