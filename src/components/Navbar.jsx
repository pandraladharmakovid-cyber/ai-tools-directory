function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}

        <a
          className="navbar-logo"
          href="/"
          aria-label="AI Tools Directory home"
        >
          <span className="navbar-logo-mark">
            AI
          </span>

          <span className="navbar-logo-text">
            Tools Directory
          </span>
        </a>

        {/* NAVIGATION */}

        <nav
          className="navbar-navigation"
          aria-label="Main navigation"
        >
          <a href="#tools">
            Tools
          </a>

          <a href="#categories">
            Categories
          </a>

          <a href="#bookmarks">
            <span
              className="navbar-bookmark-icon"
              aria-hidden="true"
            >
              ♡
            </span>

            Bookmarks
          </a>

          <a href="#about">
            About
          </a>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;