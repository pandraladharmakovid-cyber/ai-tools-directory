import CategoryCard from "./CategoryCard.jsx";

function CategoryGrid({
  categories = [],
  onCategoryClick,
}) {
  const categoryCount =
    categories.length;

  return (
    <section
      className="category-section"
      id="categories"
      aria-labelledby="category-section-title"
    >
      <div className="category-container">

        {/* ===================================================
            SECTION HEADER
           =================================================== */}

        <div className="category-header">
          <div className="category-header-main">
            <span className="section-eyebrow">
              EXPLORE
            </span>

            <h2 id="category-section-title">
              Browse AI Tools by Category
            </h2>
          </div>

          <div className="category-header-right">
            <p>
              Explore our complete collection of
              AI tools across every category.
            </p>

            <div
              className="category-total"
              aria-label={`${categoryCount} categories`}
            >
              <strong>
                {categoryCount}
              </strong>

              <span>
                {categoryCount === 1
                  ? "Category"
                  : "Categories"}
              </span>
            </div>
          </div>
        </div>

        {/* ===================================================
            CATEGORY GRID
           =================================================== */}

        {categoryCount > 0 ? (
          <div className="category-grid">
            {categories.map(
              (category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onClick={
                    onCategoryClick
                  }
                />
              )
            )}
          </div>
        ) : (
          <div
            className="category-empty"
            role="status"
          >
            <span>
              No categories available.
            </span>
          </div>
        )}

      </div>
    </section>
  );
}

export default CategoryGrid;