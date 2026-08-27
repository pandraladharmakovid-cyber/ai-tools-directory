import { useEffect, useState } from "react";

function ToolCard({ tool, onBookmarkChange }) {
  if (!tool) {
    return null;
  }

  const {
    id,
    name,
    description,
    category,
    url,
    website,
    pricing,
    logo,
    uses,
    features,
    platform,
  } = tool;

  const toolName = name || "AI Tool";
  const toolUrl = url || website || "";

  // =========================================================
  // BOOKMARK
  // =========================================================

  const bookmarkKey =
    `ai-tools-bookmark-${id || toolName}`;

  const [isBookmarked, setIsBookmarked] =
    useState(() => {
      try {
        return (
          localStorage.getItem(
            bookmarkKey
          ) === "true"
        );
      } catch {
        return false;
      }
    });

  useEffect(() => {
    try {
      if (isBookmarked) {
        localStorage.setItem(
          bookmarkKey,
          "true"
        );
      } else {
        localStorage.removeItem(
          bookmarkKey
        );
      }
    } catch {
      // localStorage may be unavailable.
    }

    if (
      typeof onBookmarkChange ===
      "function"
    ) {
      onBookmarkChange();
    }
  }, [
    bookmarkKey,
    isBookmarked,
    onBookmarkChange,
  ]);

  function toggleBookmark(event) {
    event.preventDefault();
    event.stopPropagation();

    setIsBookmarked(
      (previous) => !previous
    );
  }

  // =========================================================
  // URL / DOMAIN
  // =========================================================

  function getDomain(value) {
    if (!value) {
      return "";
    }

    try {
      const normalizedUrl =
        value.startsWith("http")
          ? value
          : `https://${value}`;

      return new URL(
        normalizedUrl
      ).hostname.replace(
        /^www\./,
        ""
      );
    } catch {
      return "";
    }
  }

  const domain =
    getDomain(toolUrl);

  const faviconUrl = domain
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
    : "";

  const displayLogo =
    logo || faviconUrl;

  // =========================================================
  // ARRAYS
  // =========================================================

  const toolUses =
    Array.isArray(uses)
      ? uses
      : typeof uses === "string"
        ? [uses]
        : [];

  const toolFeatures =
    Array.isArray(features)
      ? features
      : typeof features === "string"
        ? [features]
        : [];

  const visibleUses =
    toolUses
      .filter(Boolean)
      .slice(0, 4);

  const visibleFeatures =
    toolFeatures
      .filter(Boolean)
      .slice(0, 4);

  // =========================================================
  // LOGO
  // =========================================================

  function handleLogoError(
    event
  ) {
    event.currentTarget.style.display =
      "none";

    const fallback =
      event.currentTarget.parentElement?.querySelector(
        ".tool-card-logo-fallback"
      );

    if (fallback) {
      fallback.style.display =
        "flex";
    }
  }

  function Logo() {
    return (
      <div className="tool-card-logo">
        {displayLogo ? (
          <img
            src={displayLogo}
            alt=""
            loading="lazy"
            onError={handleLogoError}
          />
        ) : null}

        <span
          className="tool-card-logo-fallback"
          style={{
            display: displayLogo
              ? "none"
              : "flex",
          }}
        >
          {toolName
            .charAt(0)
            .toUpperCase()}
        </span>
      </div>
    );
  }

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <article
      className="tool-card"
      data-tool-id={id}
    >
      {/* =====================================================
          TOP
         ===================================================== */}

      <div className="tool-card-top">
        {toolUrl ? (
          <a
            className="tool-card-logo-link"
            href={toolUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${toolName} official website`}
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <Logo />
          </a>
        ) : (
          <Logo />
        )}

        <div className="tool-card-top-actions">
          {/* BOOKMARK */}

          <button
            type="button"
            className={`tool-card-bookmark ${
              isBookmarked
                ? "bookmarked"
                : ""
            }`}
            onClick={toggleBookmark}
            aria-label={
              isBookmarked
                ? `Remove ${toolName} from bookmarks`
                : `Bookmark ${toolName}`
            }
            aria-pressed={
              isBookmarked
            }
            title={
              isBookmarked
                ? "Remove bookmark"
                : "Bookmark"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill={
                isBookmarked
                  ? "currentColor"
                  : "none"
              }
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 3h12v18l-6-4-6 4V3z" />
            </svg>
          </button>

          {/* PRICING */}

          {pricing ? (
            <span
              className="tool-card-pricing"
              title={pricing}
            >
              {pricing}
            </span>
          ) : null}
        </div>
      </div>

      {/* =====================================================
          MAIN INFORMATION
         ===================================================== */}

      <div className="tool-card-content">
        {category ? (
          <span
            className="tool-card-category"
            title={category}
          >
            {category}
          </span>
        ) : null}

        {/* TOOL NAME */}

        {toolUrl ? (
          <a
            className="tool-card-title-link"
            href={toolUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3 className="tool-card-title">
              {toolName}
            </h3>
          </a>
        ) : (
          <h3 className="tool-card-title">
            {toolName}
          </h3>
        )}

        {/* DESCRIPTION */}

        <p className="tool-card-description">
          {description ||
            "AI tool information will be added to the directory."}
        </p>

        {/* DOMAIN */}

        {domain ? (
          <div
            className="tool-card-domain"
            title={domain}
          >
            {domain}
          </div>
        ) : null}

        {/* ===================================================
            USES
           =================================================== */}

        {visibleUses.length >
          0 && (
          <div className="tool-card-section">
            <span className="tool-card-section-title">
              USES
            </span>

            <div className="tool-card-tags">
              {visibleUses.map(
                (use, index) => (
                  <span
                    className="tool-card-tag"
                    key={`${use}-${index}`}
                    title={use}
                  >
                    {use}
                  </span>
                )
              )}
            </div>
          </div>
        )}

        {/* ===================================================
            FEATURES
           =================================================== */}

        {visibleFeatures.length >
          0 && (
          <div className="tool-card-section">
            <span className="tool-card-section-title">
              FEATURES
            </span>

            <ul className="tool-card-features">
              {visibleFeatures.map(
                (
                  feature,
                  index
                ) => (
                  <li
                    key={`${feature}-${index}`}
                  >
                    {feature}
                  </li>
                )
              )}
            </ul>
          </div>
        )}

        {/* ===================================================
            PLATFORM
           =================================================== */}

        {platform ? (
          <div className="tool-card-platform">
            <span>
              Platform
            </span>

            <strong>
              {platform}
            </strong>
          </div>
        ) : null}
      </div>

      {/* =====================================================
          WEBSITE LINK
         ===================================================== */}

      {toolUrl ? (
        <a
          className="tool-card-link"
          href={toolUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${toolName}`}
        >
          <span>
            Visit official website
          </span>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      ) : (
        <div className="tool-card-link tool-card-link-disabled">
          <span>
            Official website unavailable
          </span>
        </div>
      )}
    </article>
  );
}

export default ToolCard;