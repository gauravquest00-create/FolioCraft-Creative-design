'use client';

export default function ProjectFilters({ categories, activeCategory, onSelect }) {
  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
