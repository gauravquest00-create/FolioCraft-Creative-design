'use client';

import { Search, X } from 'lucide-react';

export default function ProjectSearch({ query, onChange }) {
  return (
    <div className="project-search">
      <Search size={15} className="project-search__icon" aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search title or technology..."
        className="project-search__input"
        aria-label="Search projects by title or technology"
      />
      {query && (
        <button
          type="button"
          className="project-search__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
