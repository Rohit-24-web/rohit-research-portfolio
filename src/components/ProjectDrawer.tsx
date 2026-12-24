import React from 'react';
import type { Project } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface ProjectDrawerProps {
  project: Project;
  onNavigate: (to: string) => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onNavigate }) => {
  return (
    <div id={`drawer-${project.slug}`} className="drawer" role="region" aria-label={`${project.title} details`}>
      <div className="drawer-grid">
        <div className="drawer-spacer" aria-hidden="true" />
        <div>
          <div className="drawer-content">
            <div>
              {project.objective && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Objective</h4>
                  <p className="drawer-text">{project.objective}</p>
                </div>
              )}

              {project.problemStatement && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Problem Statement</h4>
                  <p className="drawer-text">{project.problemStatement}</p>
                </div>
              )}

              {project.approach && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Approach</h4>
                  <p className="drawer-text">{project.approach}</p>
                </div>
              )}

              {project.architectureOverview && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Architecture</h4>
                  <p className="drawer-text">{project.architectureOverview}</p>
                </div>
              )}

              {project.individualContribution && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Individual Contribution</h4>
                  <p className="drawer-text">{project.individualContribution}</p>
                </div>
              )}
            </div>

            <div className="drawer-col-side">
              {project.verifiedOutcomes && project.verifiedOutcomes.length > 0 && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Verified Outcomes</h4>
                  <div className="drawer-metrics">
                    {project.verifiedOutcomes.map((m) => (
                      <div key={m.label} className="drawer-metric-item">
                        <div className="drawer-metric-val">{m.value}</div>
                        <div className="drawer-metric-lbl">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.datasets && project.datasets.length > 0 && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Datasets</h4>
                  <ul className="drawer-list">
                    {project.datasets.map((ds) => (
                      <li key={ds.name}>
                        {ds.url ? (
                          <a
                            href={ds.url}
                            className="inline-link"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {ds.name}
                          </a>
                        ) : (
                          <strong>{ds.name}</strong>
                        )}
                        {ds.scale ? ` — ${ds.scale}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="drawer-block">
                <h4 className="drawer-label">Stack</h4>
                <p className="drawer-text">{project.technology.join(', ')}</p>
              </div>

              {project.limitations && project.limitations.length > 0 && (
                <div className="drawer-block">
                  <h4 className="drawer-label">Limitations &amp; Scope</h4>
                  <ul className="drawer-list">
                    {project.limitations.map((lim) => (
                      <li key={lim}>{lim}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="drawer-actions">
            <a
              href={`/projects/${project.slug}`}
              className="editorial-link editorial-link--accent"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/projects/${project.slug}`);
              }}
            >
              Read case study
            </a>

            {project.links.length > 0 && (
              <div className="drawer-external-links">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    className="editorial-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ArrowUpRightIcon size={12} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
