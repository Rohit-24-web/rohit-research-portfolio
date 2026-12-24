import React from 'react';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { ArrowUpRightIcon } from './Icons';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-index">04 / Record</span>
          <div className="section-heading-group">
            <h2 id="experience-heading" className="section-title">
              Education &amp; experience
            </h2>
            <p className="section-subtitle">
              Academic affiliation, verified research collaborations, and team engineering
              contributions.
            </p>
          </div>
        </div>

        <ul className="timeline-list">
          {education.map((edu) => (
            <li key={edu.id} className="timeline-item">
              <div className="timeline-period">
                {edu.period}
                <span className="timeline-type">Education</span>
              </div>
              <div>
                <h3 className="timeline-role">{edu.programLabel}</h3>
                <p className="timeline-org">
                  {edu.school ? `${edu.school}, ` : ''}
                  {edu.institution} · {edu.location}
                  {edu.cgpa ? ` · CGPA ${edu.cgpa}` : ''}
                </p>
                <ul className="timeline-bullets">
                  {edu.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}

          {experience.map((item) => (
            <li key={item.id} className="timeline-item">
              <div className="timeline-period">
                {item.period}
                <span className="timeline-type">{item.type}</span>
              </div>
              <div>
                <h3 className="timeline-role">{item.title}</h3>
                <p className="timeline-org">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                <p className="timeline-desc">{item.description}</p>
                {item.contributions.length > 0 && (
                  <ul className="timeline-bullets">
                    {item.contributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}
                {item.url && (
                  <div style={{ marginTop: '0.85rem' }}>
                    <a
                      href={item.url}
                      className="editorial-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Inspect repository
                      <ArrowUpRightIcon size={12} />
                    </a>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
