import React, { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES, projects } from '../data/projects';
import type { ProjectCategory } from '../types/portfolio';
import { filterProjects } from '../utils/metrics';
import { ProjectFilters } from './ProjectFilters';
import { ProjectRow } from './ProjectRow';

interface ProjectIndexProps {
  onNavigate: (to: string) => void;
}

export const ProjectIndex: React.FC<ProjectIndexProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>(() => {
    if (typeof window === 'undefined') return 'All';
    const param = new URLSearchParams(window.location.search).get('category');
    if (param && PROJECT_CATEGORIES.includes(param as 'All' | ProjectCategory)) {
      return param as 'All' | ProjectCategory;
    }
    return 'All';
  });

  const [expandedSlug, setExpandedSlug] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('open');
  });

  const filtered = useMemo(() => filterProjects(projects, activeCategory), [activeCategory]);

  const updateUrlParams = (cat: 'All' | ProjectCategory, open: string | null) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (cat === 'All') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', cat);
    }
    if (open) {
      url.searchParams.set('open', open);
    } else {
      url.searchParams.delete('open');
    }
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const handleSelectCategory = (cat: 'All' | ProjectCategory) => {
    setActiveCategory(cat);
    const nextOpen =
      expandedSlug && filterProjects(projects, cat).some((p) => p.slug === expandedSlug)
        ? expandedSlug
        : null;
    setExpandedSlug(nextOpen);
    updateUrlParams(cat, nextOpen);
  };

  const handleToggle = (slug: string) => {
    const next = expandedSlug === slug ? null : slug;
    setExpandedSlug(next);
    updateUrlParams(activeCategory, next);
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-index">01 / Index</span>
          <div className="section-heading-group">
            <h2 id="projects-heading" className="section-title">
              Selected projects
            </h2>
            <p className="section-subtitle">
              Expand any row for problem context, datasets, verified metrics, and scope notes, or
              open the full case study. Prototypes without public repositories are explicitly marked.
            </p>
          </div>
        </div>

        <ProjectFilters
          categories={PROJECT_CATEGORIES}
          activeCategory={activeCategory}
          resultCount={filtered.length}
          totalCount={projects.length}
          onSelect={handleSelectCategory}
        />

        <div className="ledger-head" aria-hidden="true">
          <span>No.</span>
          <span>Project</span>
          <span>Domain</span>
          <span>Technology</span>
          <span>Year</span>
          <span style={{ textAlign: 'right' }}>Open</span>
        </div>

        {filtered.length > 0 ? (
          <ul className="ledger-list">
            {filtered.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                isExpanded={expandedSlug === project.slug}
                onToggle={handleToggle}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <span>No projects match the “{activeCategory}” category.</span>
            <button
              type="button"
              className="action-btn"
              onClick={() => handleSelectCategory('All')}
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
