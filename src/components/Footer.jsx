function Footer() {
  const currentYear =
    new Date().getFullYear();

  return (
    <footer
      className="footer"
      id="about"
    >
      <div className="footer-container">

        {/* ===================================================
            MAIN FOOTER
           =================================================== */}

        <div className="footer-main">

          {/* BRAND / ABOUT */}

          <div className="footer-brand">
            <a
              className="footer-logo"
              href="/"
              aria-label="AI Tools Directory home"
            >
              <span className="footer-logo-mark">
                AI
              </span>

              <span className="footer-logo-text">
                Tools Directory
              </span>
            </a>

            <p className="footer-description">
              A curated directory of AI tools designed
              to make discovering useful artificial
              intelligence tools faster and easier.
            </p>

            <p className="footer-description">
              Explore tools for coding, images, video,
              writing, productivity, education,
              business, and many other use cases.
            </p>
          </div>


          {/* DIRECTORY */}

          <div className="footer-links">

            <div className="footer-column">
              <h3>
                Directory
              </h3>

              <a href="#tools">
                All Tools
              </a>

              <a href="#categories">
                Categories
              </a>

              <a href="#bookmarks">
                Bookmarks
              </a>
            </div>


            {/* CONTACT */}

            <div className="footer-column">
              <h3>
                Contact
              </h3>

              <a
                href="mailto:pandraladharmakovid@gmail.com"
              >
                Email
              </a>

              <a
                href="tel:+917989500901"
              >
                Phone
              </a>

              <a
                href="https://github.com/pandraladharmakovid-cyber"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>


            {/* CREATOR */}

            <div className="footer-column">
              <h3>
                Created By
              </h3>

              <span className="footer-person-name">
                P Dharma Kovidh
              </span>

              <span className="footer-person-role">
                B.Tech AI/ML
              </span>
            </div>

          </div>
        </div>


        {/* ===================================================
            CONTACT CARD
           =================================================== */}

        <div className="footer-contact-card">

          <div className="footer-contact-heading">
            <span className="footer-contact-eyebrow">
              GET IN TOUCH
            </span>

            <h2>
              Have a question?
            </h2>

            <p>
              Feel free to reach out through email,
              phone, or GitHub.
            </p>
          </div>


          <div className="footer-contact-actions">

            <a
              className="footer-contact-action"
              href="mailto:pandraladharmakovid@gmail.com"
            >
              <span className="footer-contact-icon">
                @
              </span>

              <span>
                <small>
                  Email
                </small>

                <strong>
                  pandraladharmakovid@gmail.com
                </strong>
              </span>
            </a>


            <a
              className="footer-contact-action"
              href="tel:+917989500901"
            >
              <span className="footer-contact-icon">
                ☎
              </span>

              <span>
                <small>
                  Phone
                </small>

                <strong>
                  +91 79895 09001
                </strong>
              </span>
            </a>


            <a
              className="footer-contact-action"
              href="https://github.com/pandraladharmakovid-cyber"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="footer-contact-icon">
                GH
              </span>

              <span>
                <small>
                  GitHub
                </small>

                <strong>
                  pandraladharmakovid-cyber
                </strong>
              </span>
            </a>

          </div>
        </div>


        {/* ===================================================
            BOTTOM
           =================================================== */}

        <div className="footer-bottom">

          <p>
            © {currentYear} AI Tools Directory.
            All rights reserved.
          </p>

          <p>
            Created by P Dharma Kovidh
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;