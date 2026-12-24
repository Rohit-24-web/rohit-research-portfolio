import type { Experience } from '../types/portfolio';

export const experience: Experience[] = [
  {
    id: 'amrita-research',
    title: 'Undergraduate Research Collaborator',
    organization: 'Amrita School of Engineering, Amrita Vishwa Vidyapeetham',
    type: 'Research',
    period: '2026',
    location: 'Chennai, India',
    description:
      'Co-authored peer-reviewed, preprint, and revision-stage studies spanning cheminformatics, satellite gravimetry forecasting, and ECG uncertainty quantification.',
    contributions: [
      'Co-authored a peer-reviewed BioMedInformatics article evaluating molecular fingerprint–descriptor fusion on scaffold-stratified external blood–brain barrier permeability benchmarks.',
      'First-authored the Research Square preprint examining leakage-controlled ConvLSTM forecasting of GRACE-derived terrestrial water storage over Tamil Nadu.',
      'Led implementation and frozen-protocol revision experiments for a confound-aware ECG dataset-shift benchmark under major revision at MDPI MAKE, archived with SHA-256 verification on Figshare.',
    ],
    verificationStatus: 'verified-public',
    _evidence:
      'Crossref DOI 10.3390/biomedinformatics6060112; Research Square DOI 10.21203/rs.3.rs-11340997/v1; Figshare DOI 10.6084/m9.figshare.35364391; GitHub Rohit-24-web/ECG-Uncertainty-Dataset-Shift.',
  },
  {
    id: 'valuehealth-hackathon',
    title: 'Team Member — Track A (Team 63)',
    organization: 'ValueHealth Expense Claim Checker',
    type: 'Hackathon',
    period: 'December 2026',
    description:
      'Collaborated on a deterministic-plus-ML reimbursement policy checker backed by PostgreSQL, FastAPI, and sealed evaluation splits.',
    contributions: [
      'Authored merged PR #5 adding QA boundary/API/database tests, extractor header fixes, empty POLICY_VERSION handling, and classifier documentation.',
      'Authored merged PR #6 building the zero-build FastAPI Expense Claim Checker dashboard and integration tests.',
      'Authored merged PR #7 implementing a reproducible, leakage-checked receipt classifier pipeline (candidate TF-IDF + Logistic Regression reaching 0.9086 Macro F1 on the held-back synthetic split) and model card.',
    ],
    url: 'https://github.com/Varun-2311/Team-63_ValueHealth',
    verificationStatus: 'verified-public',
    _evidence: 'Verified merged PRs #5, #6, #7 authored by Rohit-24-web in Varun-2311/Team-63_ValueHealth.',
  },
  // TODO: Add Blue Bottle Solutions internship once role title, dates, and verified responsibilities are confirmed.
];
