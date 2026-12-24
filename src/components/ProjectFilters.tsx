import React from 'react';
import type { ProjectCategory } from '../types/portfolio';

interface ProjectFiltersProps {
  categories: Array<'All' | ProjectCategory>;
  activeCategory: 'All' | ProjectCategory;
  resultCount: number;
  totalCount: number;
  onSelect: (category: 'All' | ProjectCategory) => void;
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  categories,
  activeCategory,
  resultCount,
  totalCount,
  onSelect,
}) => {
  return (
    <div className="filters-bar">
      <div className="filters-list" role="group" aria-label="Filter projects by domain">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filter-btn"
            aria-pressed={activeCategory === cat}
            onClick={() => onSelect(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="filter-count" aria-live="polite">
        Showing {resultCount} of {totalCount}
      </div>
    </div>
  );
};
