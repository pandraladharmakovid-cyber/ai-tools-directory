import React from "react";

function CategoryCard({
  category,
  onClick,
}) {
  if (!category) {
    return null;
  }

  const {
    id,
    name = "Unknown Category",
    description = "",
    icon = "✦",
    count = 0,
  } = category;

  const safeCount =
    Number.isFinite(Number(count))
      ? Number(count)
      : 0;

  function handleClick() {
    if (typeof onClick === "function") {
      onClick(category);
    }
  }

  function handleKeyDown(event) {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      handleClick();
    }
  }

  return (
    <article
      className="category-card"
      data-category-id={id}
      data-category-name={name}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Browse ${name}, ${safeCount} ${
        safeCount === 1 ? "tool" : "tools"
      }`}
    >
      <div
        className="category-card-top"
      >
        <div
          className="category-card-icon"
          aria-hidden="true"
        >
          {icon}
        </div>

        <span
          className="category-card-arrow"
          aria-hidden="true"
        >
          →
        </span>
      </div>

      <div className="category-card-content">
        <h3 className="category-card-title">
          {name}
        </h3>

        {description ? (
          <p className="category-card-description">
            {description}
          </p>
        ) : null}

        <div className="category-card-footer">
          <span className="category-card-count">
            {safeCount.toLocaleString()}{" "}
            {safeCount === 1
              ? "Tool"
              : "Tools"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default CategoryCard;