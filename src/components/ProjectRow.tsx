import React from 'react';
import type { Project } from '../types/portfolio';
import { PlusIcon } from './Icons';
import { ProjectDrawer } from './ProjectDrawer';

interface ProjectRowProps {
  project: Project;
  isExpanded: boolean;
  onToggle: (slug: string) => void;
  onNavigate: (to: string) => void;
}

export const ProjectRow: React.FC<ProjectRowProps> = ({
  project,
  isExpanded,
  onToggle,
  onNavigate,
}) => {
  const isAccentStatus = project.status === 'Published';

  return (
    <li className="ledger-item">
      <button
        type="button"
        className="ledger-row-btn"
        aria-expanded={isExpanded}
        aria-controls={`drawer-${project.slug}`}
        onClick={() => onToggle(project.slug)}
      >
        <span className="ledger-idx">{project.index}</span>
        <span className="ledger-title-wrap">
          <span className="ledger-title">{project.title}</span>
          <span
            className={`ledger-status-tag${isAccentStatus ? ' ledger-status-tag--accent' : ''}`}
          >
            {project.status}
          </span>
        </span>
        <span className="ledger-domain">{project.domain}</span>
        <span className="ledger-tech">{project.technology.slice(0, 4).join(', ')}</span>
        <span className="ledger-year">{project.year}</span>
        <span className="ledger-toggle" aria-hidden="true">
          <PlusIcon size={15} />
        </span>
      </button>

      {isExpanded && <ProjectDrawer project={project} onNavigate={onNavigate} />}
    </li>
  );
};
