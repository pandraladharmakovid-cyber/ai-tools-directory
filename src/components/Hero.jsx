import SearchBar from "./SearchBar.jsx";

function Hero({ onSearch }) {
  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-eyebrow">
            ✦ THE AI TOOLS DIRECTORY
          </span>

          <h1 id="hero-title">
            1,000+ AI tools.
            <span className="hero-title-accent">
              {" "}One place.
            </span>
          </h1>

          <p className="hero-description">
            Discover AI tools for coding, images,
            video, writing, productivity, education,
            business, and more.
          </p>

          <SearchBar onSearch={onSearch} />

          <div
            className="hero-stats"
            aria-label="Directory statistics"
          >
            <div className="hero-stat">
              <strong>1,012+</strong>
              <span>AI Tools</span>
            </div>

            <div
              className="hero-stat-divider"
              aria-hidden="true"
            />

            <div className="hero-stat">
              <strong>19+</strong>
              <span>Categories</span>
            </div>

            <div
              className="hero-stat-divider"
              aria-hidden="true"
            />

            <div className="hero-stat">
              <strong>Explore</strong>
              <span>Search &amp; Discover</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;