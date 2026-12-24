import type { Education } from '../types/portfolio';

export const education: Education[] = [
  {
    id: 'amrita-ug',
    institution: 'Amrita Vishwa Vidyapeetham',
    school: 'Amrita School of Engineering',
    location: 'Chennai, India',
    // TODO: Confirm exact B.Tech degree title (ECE vs. Computer and Communication Engineering) before specifying.
    programLabel: 'Undergraduate Engineering Programme',
    period: 'Expected 2027',
    cgpa: '8.15 / 10',
    details: [
      'Published and preprint research affiliated with the Department of Electronics and Communication Engineering.',
      'Coursework and project focus across machine learning, biomedical signal processing, communication systems, and embedded hardware.',
    ],
    _evidence:
      'Degree title intentionally kept neutral pending author confirmation: published affiliations list ECE; GitHub profile README states Computer and Communication Engineering.',
  },
];
