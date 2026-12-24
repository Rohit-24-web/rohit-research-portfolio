import React from 'react';
import { technicalNotes } from '../data/notes';
import { ArrowUpRightIcon } from './Icons';

interface TechnicalNotesProps {
  onNavigate: (to: string) => void;
}

export const TechnicalNotes: React.FC<TechnicalNotesProps> = ({ onNavigate }) => {
  return (
    <section id="notes" className="section" aria-labelledby="notes-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-index">03 / Notes</span>
          <div className="section-heading-group">
            <h2 id="notes-heading" className="section-title">
              Methods &amp; technical notes
            </h2>
            <p className="section-subtitle">
              Short working notes on signal preprocessing, leakage control, evaluation hygiene, and
              hardware simulation tied directly to documented project pipelines.
            </p>
          </div>
        </div>

        <ul className="notes-list">
          {technicalNotes.map((note) => (
            <li key={note.id}>
              <a
                href={`/notes/${note.slug}`}
                className="note-row"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/notes/${note.slug}`);
                }}
              >
                <span className="ledger-idx">{note.index}</span>
                <span className="note-row-title">{note.title}</span>
                <span className="note-row-cat">{note.category}</span>
                <span className="note-row-time">{note.readingTime}</span>
                <span style={{ justifySelf: 'end' }}>
                  <ArrowUpRightIcon size={14} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
