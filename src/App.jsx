import {
  useCallback,
  useMemo,
  useState,
} from "react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategoryGrid from "./components/CategoryGrid.jsx";
import ToolCard from "./components/ToolCard.jsx";
import Footer from "./components/Footer.jsx";

import tools from "./data/tools.js";
import categories from "./data/categories.js";

import "./App.css";

const TOOLS_PER_PAGE = 24;

function normalizeCategory(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ");
}

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");

  // =========================================================
  // BOOKMARKS
  // =========================================================

  const getBookmarkedToolIds = useCallback(() => {
    try {
      const bookmarkedIds = [];

      for (
        let index = 0;
        index < localStorage.length;
        index += 1
      ) {
        const key = localStorage.key(index);

        if (
          !key ||
          !key.startsWith("ai-tools-bookmark-")
        ) {
          continue;
        }

        const value = localStorage.getItem(key);

        if (value === "true") {
          bookmarkedIds.push(
            key.replace(
              "ai-tools-bookmark-",
              ""
            )
          );
        }
      }

      return bookmarkedIds;
    } catch {
      return [];
    }
  }, []);

  const [
    bookmarkedToolIds,
    setBookmarkedToolIds,
  ] = useState(() => getBookmarkedToolIds());

  /*
   * This function is intentionally memoized.
   * ToolCard uses it when a bookmark changes.
   */
  const refreshBookmarks = useCallback(() => {
    setBookmarkedToolIds(
      getBookmarkedToolIds()
    );
  }, [getBookmarkedToolIds]);

  const bookmarkedTools = useMemo(() => {
    if (bookmarkedToolIds.length === 0) {
      return [];
    }

    return tools.filter((tool) =>
      bookmarkedToolIds.includes(
        String(tool.id)
      )
    );
  }, [bookmarkedToolIds]);

  // =========================================================
  // CATEGORY HELPERS
  // =========================================================

  function toolMatchesCategory(tool, categoryId) {
    if (!categoryId) {
      return true;
    }

    const selectedCategoryData = categories.find(
      (category) => category.id === categoryId
    );

    if (!selectedCategoryData) {
      return false;
    }

    const toolCategory = normalizeCategory(
      tool.category
    );

    const expectedCategory = normalizeCategory(
      selectedCategoryData.name
    );

    return toolCategory === expectedCategory;
  }

// =========================================================
// SEARCH HELPERS
// =========================================================

const SEARCH_SYNONYMS = {
  img: [
    "image",
    "images",
  ],

  photo: [
    "image",
    "images",
    "photography",
  ],

  pics: [
    "image",
    "images",
    "picture",
    "pictures",
  ],

  picture: [
    "image",
    "images",
  ],

  pictures: [
    "image",
    "images",
  ],

  gen: [
    "generate",
    "generation",
    "generator",
  ],

  ai: [
    "artificial intelligence",
  ],

  dev: [
    "developer",
    "development",
    "coding",
    "programming",
  ],

  code: [
    "coding",
    "programming",
    "developer",
    "development",
  ],

  programming: [
    "coding",
    "developer",
    "development",
  ],

  voice: [
    "audio",
    "speech",
    "speaking",
  ],

  music: [
    "audio",
    "sound",
    "song",
  ],

  video: [
    "videos",
    "animation",
    "movie",
    "editing",
  ],

  writing: [
    "writer",
    "content",
    "copywriting",
    "text",
  ],

  text: [
    "writing",
    "content",
    "copywriting",
  ],

  resume: [
    "cv",
    "career",
    "job",
  ],

  cv: [
    "resume",
    "career",
    "job",
  ],

  presentation: [
    "presentations",
    "slides",
    "pitch deck",
  ],

  presentations: [
    "presentation",
    "slides",
    "pitch deck",
  ],

  marketing: [
    "advertising",
    "sales",
    "growth",
  ],

  sales: [
    "marketing",
    "customer",
    "crm",
  ],

  productivity: [
    "workflow",
    "tasks",
    "organization",
  ],

  study: [
    "education",
    "learning",
    "school",
  ],

  learn: [
    "education",
    "learning",
    "study",
  ],

  education: [
    "learning",
    "study",
    "teaching",
  ],
};


// =========================================================
// SEARCH TEXT NORMALIZATION
// =========================================================

function normalizeSearchText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[_/-]/g, " ")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}


// =========================================================
// SEARCH TOKEN EXPANSION
// =========================================================

function expandSearchToken(token) {
  const normalizedToken =
    normalizeSearchText(token);

  const expanded = new Set([
    normalizedToken,
  ]);

  const synonyms =
    SEARCH_SYNONYMS[normalizedToken];

  if (synonyms) {
    synonyms.forEach((synonym) => {
      expanded.add(
        normalizeSearchText(synonym)
      );
    });
  }

  return Array.from(expanded);
}


// =========================================================
// SEARCH QUERY TOKENS
// =========================================================

function getSearchTokens(query) {
  const normalizedQuery =
    normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  return normalizedQuery
    .split(" ")
    .filter(Boolean)
    .flatMap(expandSearchToken);
}


// =========================================================
// TOOL SEARCH TEXT
// =========================================================

function getToolSearchData(tool) {
  const features = Array.isArray(tool.features)
    ? tool.features.join(" ")
    : tool.features || "";

  const useCases = Array.isArray(tool.useCases)
    ? tool.useCases.join(" ")
    : tool.useCases || "";

  const tags = Array.isArray(tool.tags)
    ? tool.tags.join(" ")
    : tool.tags || "";

  const keywords = Array.isArray(tool.keywords)
    ? tool.keywords.join(" ")
    : tool.keywords || "";

  const category =
    tool.category || "";

  const name =
    tool.name || "";

  const canonicalName =
    tool.canonicalName || "";

  const description =
    tool.description || "";

  const url =
    tool.url || "";

  return {
    name: normalizeSearchText(name),

    canonicalName:
      normalizeSearchText(canonicalName),

    category:
      normalizeSearchText(category),

    description:
      normalizeSearchText(description),

    features:
      normalizeSearchText(features),

    useCases:
      normalizeSearchText(useCases),

    tags:
      normalizeSearchText(tags),

    keywords:
      normalizeSearchText(keywords),

    url:
      normalizeSearchText(url),

    all: normalizeSearchText(
      [
        name,
        canonicalName,
        category,
        description,
        features,
        useCases,
        tags,
        keywords,
        url,
      ].join(" ")
    ),
  };
}


// =========================================================
// SEARCH SCORE
// =========================================================

function scoreTool(tool, query) {
  const queryTokens =
    getSearchTokens(query);

  if (queryTokens.length === 0) {
    return 0;
  }

  const data =
    getToolSearchData(tool);

  let score = 0;

  const originalTokens =
    normalizeSearchText(query)
      .split(" ")
      .filter(Boolean);

  // -------------------------------------------------------
  // Exact complete query
  // -------------------------------------------------------

  const normalizedQuery =
    normalizeSearchText(query);

  if (
    normalizedQuery &&
    data.name === normalizedQuery
  ) {
    score += 1000;
  }

  if (
    normalizedQuery &&
    data.canonicalName === normalizedQuery
  ) {
    score += 900;
  }

  if (
    normalizedQuery &&
    data.category.includes(normalizedQuery)
  ) {
    score += 700;
  }

  if (
    normalizedQuery &&
    data.description.includes(normalizedQuery)
  ) {
    score += 450;
  }

  // -------------------------------------------------------
  // Original query tokens
  // -------------------------------------------------------

  for (const token of originalTokens) {
    if (!token) {
      continue;
    }

    if (data.name === token) {
      score += 180;
    } else if (data.name.includes(token)) {
      score += 120;
    }

    if (data.canonicalName === token) {
      score += 160;
    } else if (
      data.canonicalName.includes(token)
    ) {
      score += 105;
    }

    if (
      data.category.includes(token)
    ) {
      score += 95;
    }

    if (
      data.description.includes(token)
    ) {
      score += 45;
    }

    if (
      data.features.includes(token)
    ) {
      score += 35;
    }

    if (
      data.useCases.includes(token)
    ) {
      score += 35;
    }

    if (
      data.tags.includes(token)
    ) {
      score += 50;
    }

    if (
      data.keywords.includes(token)
    ) {
      score += 55;
    }
  }

  // -------------------------------------------------------
  // Expanded synonym tokens
  // -------------------------------------------------------

  const expandedTokens =
    getSearchTokens(query);

  for (const token of expandedTokens) {
    if (!token) {
      continue;
    }

    if (
      data.category.includes(token)
    ) {
      score += 85;
    }

    if (
      data.name.includes(token)
    ) {
      score += 75;
    }

    if (
      data.canonicalName.includes(token)
    ) {
      score += 65;
    }

    if (
      data.description.includes(token)
    ) {
      score += 30;
    }

    if (
      data.features.includes(token)
    ) {
      score += 25;
    }

    if (
      data.useCases.includes(token)
    ) {
      score += 25;
    }

    if (
      data.tags.includes(token)
    ) {
      score += 30;
    }

    if (
      data.keywords.includes(token)
    ) {
      score += 35;
    }
  }

  // -------------------------------------------------------
  // Multi-word intent bonuses
  // -------------------------------------------------------

  const search =
    normalizeSearchText(query);

  if (
    search.includes("image") &&
    (
      search.includes("generat") ||
      search.includes("create") ||
      search.includes("design")
    )
  ) {
    if (
      data.category.includes("image") &&
      data.category.includes("design")
    ) {
      score += 500;
    }

    if (
      data.description.includes("image generation") ||
      data.description.includes("image generator") ||
      data.description.includes("image creation")
    ) {
      score += 350;
    }
  }

  if (
    search.includes("video") &&
    (
      search.includes("generat") ||
      search.includes("edit") ||
      search.includes("create")
    )
  ) {
    if (
      data.category.includes("video")
    ) {
      score += 500;
    }
  }

  if (
    search.includes("code") ||
    search.includes("coding") ||
    search.includes("programming") ||
    search.includes("developer")
  ) {
    if (
      data.category.includes("coding") ||
      data.category.includes("developer")
    ) {
      score += 450;
    }
  }

  if (
    search.includes("voice") ||
    search.includes("speech")
  ) {
    if (
      data.category.includes("audio") ||
      data.category.includes("voice")
    ) {
      score += 450;
    }
  }

  if (
    search.includes("learn") ||
    search.includes("study") ||
    search.includes("education")
  ) {
    if (
      data.category.includes("education") ||
      data.category.includes("learning")
    ) {
      score += 450;
    }
  }

  // -------------------------------------------------------
  // All-token match bonus
  // -------------------------------------------------------

  const uniqueOriginalTokens =
    Array.from(
      new Set(originalTokens)
    );

  if (
    uniqueOriginalTokens.length > 1
  ) {
    const everyTokenMatches =
      uniqueOriginalTokens.every(
        (token) =>
          data.all.includes(token) ||
          expandedTokens.some(
            (expandedToken) =>
              data.all.includes(
                expandedToken
              )
          )
      );

    if (everyTokenMatches) {
      score += 300;
    }
  }

  return score;
}


// =========================================================
// SEARCH + CATEGORY FILTERING
// =========================================================

const filteredTools = useMemo(() => {
  const query =
    searchQuery.trim();

  const results = tools.filter((tool) => {
    if (
      selectedCategory &&
      !toolMatchesCategory(
        tool,
        selectedCategory
      )
    ) {
      return false;
    }

    if (!query) {
      return true;
    }

    return scoreTool(
      tool,
      query
    ) > 0;
  });

  if (!query) {
    return results;
  }

  return results
    .map((tool, index) => ({
      tool,
      score: scoreTool(
        tool,
        query
      ),
      originalIndex: index,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      return (
        a.originalIndex -
        b.originalIndex
      );
    })
    .map((item) => item.tool);
}, [
  searchQuery,
  selectedCategory,
]);

  // =========================================================
  // PAGINATION
  // =========================================================

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredTools.length /
        TOOLS_PER_PAGE
    )
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) *
    TOOLS_PER_PAGE;

  const endIndex =
    startIndex + TOOLS_PER_PAGE;

  const currentTools =
    filteredTools.slice(
      startIndex,
      endIndex
    );

  const paginationPages = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    const pages = [];

    pages.push(1);

    if (safeCurrentPage > 4) {
      pages.push("left-ellipsis");
    }

    const startPage = Math.max(
      2,
      safeCurrentPage - 1
    );

    const endPage = Math.min(
      totalPages - 1,
      safeCurrentPage + 1
    );

    for (
      let page = startPage;
      page <= endPage;
      page += 1
    ) {
      pages.push(page);
    }

    if (
      safeCurrentPage <
      totalPages - 3
    ) {
      pages.push("right-ellipsis");
    }

    pages.push(totalPages);

    return pages;
  }, [
    safeCurrentPage,
    totalPages,
  ]);

  // =========================================================
  // SEARCH
  // =========================================================

  function handleSearch(query) {
    setSearchQuery(query);
    setSelectedCategory("");
    setCurrentPage(1);
  }

  // =========================================================
  // CATEGORY SELECTION
  // =========================================================

  function handleCategorySelect(category) {
    const categoryId =
      typeof category === "string"
        ? category
        : category?.id || "";

    setSelectedCategory(categoryId);
    setSearchQuery("");
    setCurrentPage(1);

    window.setTimeout(() => {
      const toolsSection =
        document.getElementById("tools");

      if (toolsSection) {
        toolsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 0);
  }

  // =========================================================
  // CLEAR CATEGORY
  // =========================================================

  function clearCategory() {
    setSelectedCategory("");
    setSearchQuery("");
    setCurrentPage(1);
  }

  // =========================================================
  // PAGINATION
  // =========================================================

  function handlePageChange(page) {
    if (
      page < 1 ||
      page > totalPages
    ) {
      return;
    }

    setCurrentPage(page);

    window.setTimeout(() => {
      const toolsSection =
        document.getElementById("tools");

      if (toolsSection) {
        toolsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 0);
  }

  // =========================================================
  // CLEAR SEARCH
  // =========================================================

  function clearSearch() {
    setSearchQuery("");
    setCurrentPage(1);
  }

  // =========================================================
  // BOOKMARKS NAVIGATION
  // =========================================================

  function handleShowBookmarks() {
    refreshBookmarks();

    window.setTimeout(() => {
      const bookmarksSection =
        document.getElementById(
          "bookmarks"
        );

      if (bookmarksSection) {
        bookmarksSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 0);
  }

  // =========================================================
  // TOOLS NAVIGATION
  // =========================================================

  function handleShowTools() {
    window.setTimeout(() => {
      const toolsSection =
        document.getElementById("tools");

      if (toolsSection) {
        toolsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 0);
  }

  // =========================================================
  // CATEGORY DISPLAY NAME
  // =========================================================

  const selectedCategoryName = useMemo(() => {
    if (!selectedCategory) {
      return "";
    }

    const category =
      categories.find(
        (item) =>
          item.id === selectedCategory
      );

    return category?.name || "";
  }, [selectedCategory]);

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="app">
      <Navbar />

      <main className="app-main">
        <Hero onSearch={handleSearch} />

        <CategoryGrid
          categories={categories}
          onCategoryClick={
            handleCategorySelect
          }
        />

        {/* ===================================================
            BOOKMARKS
           =================================================== */}

        <section
          className="bookmarks-section"
          id="bookmarks"
          aria-labelledby="bookmarks-section-title"
        >
          <div className="tools-container">
            <div className="tools-header">
              <span className="section-eyebrow">
                SAVED TOOLS
              </span>

              <h2 id="bookmarks-section-title">
                🔖 Your Bookmarks
              </h2>

              <p>
                {bookmarkedTools.length > 0
                  ? `You have ${bookmarkedTools.length} saved ${
                      bookmarkedTools.length ===
                      1
                        ? "tool"
                        : "tools"
                    }.`
                  : "Save your favorite AI tools here for quick access."}
              </p>
            </div>

            {bookmarkedTools.length >
            0 ? (
              <>
                <div className="tools-count">
                  <strong>
                    {
                      bookmarkedTools.length
                    }
                  </strong>

                  <span>
                    bookmarked{" "}
                    {bookmarkedTools.length ===
                    1
                      ? "tool"
                      : "tools"}
                  </span>
                </div>

                <div className="tools-grid">
                  {bookmarkedTools.map(
                    (tool) => (
                      <ToolCard
                        key={tool.id}
                        tool={tool}
                        onBookmarkChange={
                          refreshBookmarks
                        }
                      />
                    )
                  )}
                </div>
              </>
            ) : (
              <div className="bookmarks-empty">
                <div className="bookmarks-empty-icon">
                  🔖
                </div>

                <h3>
                  No bookmarks yet
                </h3>

                <p>
                  Click the bookmark icon
                  on any AI tool to save it
                  here.
                </p>

                <button
                  type="button"
                  onClick={
                    handleShowTools
                  }
                >
                  Explore AI Tools
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ===================================================
            TOOLS
           =================================================== */}

        <section
          className="tools-section"
          id="tools"
          aria-labelledby="tools-section-title"
        >
          <div className="tools-container">
            <div className="tools-header">
              <span className="section-eyebrow">
                DIRECTORY
              </span>

              <h2 id="tools-section-title">
                {selectedCategory
                  ? selectedCategoryName
                  : searchQuery
                    ? "Search Results"
                    : "Explore AI Tools"}
              </h2>

              <p>
                {selectedCategory
                  ? `${filteredTools.length.toLocaleString()} tools in ${selectedCategoryName}.`
                  : searchQuery
                    ? `${filteredTools.length.toLocaleString()} tools found for "${searchQuery}".`
                    : `Browse ${tools.length.toLocaleString()} AI tools across our directory.`}
              </p>
            </div>

            <div className="tools-count">
              <strong>
                {filteredTools.length.toLocaleString()}
              </strong>

              <span>
                {selectedCategory
                  ? `${selectedCategoryName} tools`
                  : searchQuery
                    ? "matching tools"
                    : "AI tools in the directory"}
              </span>
            </div>

            {(selectedCategory ||
              searchQuery) && (
              <button
                type="button"
                className="category-clear-button"
                onClick={
                  selectedCategory
                    ? clearCategory
                    : clearSearch
                }
              >
                ← Show All Tools
              </button>
            )}

            {currentTools.length >
            0 ? (
              <>
                <div className="tools-grid">
                  {currentTools.map(
                    (tool) => (
                      <ToolCard
                        key={tool.id}
                        tool={tool}
                        onBookmarkChange={
                          refreshBookmarks
                        }
                      />
                    )
                  )}
                </div>

                <div className="pagination">
                  <div className="pagination-info">
                    Showing{" "}
                    <strong>
                      {startIndex + 1}
                    </strong>
                    {" – "}
                    <strong>
                      {Math.min(
                        endIndex,
                        filteredTools.length
                      )}
                    </strong>
                    {" of "}
                    <strong>
                      {filteredTools.length.toLocaleString()}
                    </strong>
                  </div>

                  <div
                    className="pagination-controls"
                    aria-label="Tool directory pages"
                  >
                    <button
                      type="button"
                      className="pagination-arrow"
                      disabled={
                        safeCurrentPage ===
                        1
                      }
                      onClick={() =>
                        handlePageChange(
                          safeCurrentPage -
                            1
                        )
                      }
                      aria-label="Previous page"
                    >
                      ←
                    </button>

                    {paginationPages.map(
                      (page, index) => {
                        if (
                          page ===
                            "left-ellipsis" ||
                          page ===
                            "right-ellipsis"
                        ) {
                          return (
                            <span
                              key={`${page}-${index}`}
                              className="pagination-ellipsis"
                              aria-hidden="true"
                            >
                              …
                            </span>
                          );
                        }

                        return (
                          <button
                            key={page}
                            type="button"
                            className={
                              page ===
                              safeCurrentPage
                                ? "pagination-number active"
                                : "pagination-number"
                            }
                            onClick={() =>
                              handlePageChange(
                                page
                              )
                            }
                            aria-label={`Go to page ${page}`}
                            aria-current={
                              page ===
                              safeCurrentPage
                                ? "page"
                                : undefined
                            }
                          >
                            {page}
                          </button>
                        );
                      }
                    )}

                    <button
                      type="button"
                      className="pagination-arrow"
                      disabled={
                        safeCurrentPage ===
                        totalPages
                      }
                      onClick={() =>
                        handlePageChange(
                          safeCurrentPage +
                            1
                        )
                      }
                      aria-label="Next page"
                    >
                      →
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="tools-no-results">
                <h3>
                  No tools found
                </h3>

                <p>
                  There are no tools matching
                  this category or search.
                </p>

                <button
                  type="button"
                  onClick={clearCategory}
                >
                  Show All Tools
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;