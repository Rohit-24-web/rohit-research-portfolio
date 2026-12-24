import type { Publication, ResearchArtifact } from '../types/portfolio';

export const publications: Publication[] = [
  {
    id: 'bbb-biomedinformatics-2026',
    title:
      'Fingerprint–Descriptor Fusion Improves Scaffold-Stratified External Performance in Blood–Brain Barrier Permeability Prediction',
    authors: [
      'Rithikkaa Suresh Jyothi Bai',
      'Rohit Palanisamy',
      'Rahul Sanmugam Gopi',
      'Amirthalakshmi Thirumalai Maadapoosi',
    ],
    highlightAuthor: 'Rohit Palanisamy',
    venue: 'BioMedInformatics',
    venueDetail: 'MDPI · Volume 6, Issue 6, Article 112',
    year: 2026,
    publishedDate: '2026-11-19',
    status: 'Published',
    abstract:
      'Using 2,039 curated molecules, this study compared 2048-bit circular fingerprints, ten physicochemical descriptors, and their concatenation across two tree ensembles and a Tanimoto-kernel support vector machine under a single protocol, then validated on 2,201 external compounds sharing no skeleton with training data. Robustness was assessed through feature-subsampling sweeps, structural standardization, and replication in a second software environment.',
    methodology:
      'Controlled cross-learner evaluation of molecular representation fusion versus single representations under scaffold-stratified external validation and multi-environment replication.',
    keyFindings: [
      'Fingerprint–descriptor fusion improved external ranking over either single representation across every tested learner and subsampling setting (all intervals excluding zero).',
      'Best configuration achieved an external ROC-AUC of 0.782 (95% CI 0.763–0.801), dropping to 0.740 on compounds whose scaffolds were absent from training.',
      'The 248-molecule internal test set could not separate most models, showing small internal splits cannot support model-selection claims.',
    ],
    doi: '10.3390/biomedinformatics6060112',
    url: 'https://www.mdpi.com/2673-7426/6/6/112',
    license: 'CC BY 4.0',
    bibtex: `@article{bai2026bbb,
  title   = {Fingerprint--Descriptor Fusion Improves Scaffold-Stratified External Performance in Blood--Brain Barrier Permeability Prediction},
  author  = {Suresh Jyothi Bai, Rithikkaa and Palanisamy, Rohit and Sanmugam Gopi, Rahul and Thirumalai Maadapoosi, Amirthalakshmi},
  journal = {BioMedInformatics},
  volume  = {6},
  number  = {6},
  pages   = {112},
  year    = {2026},
  doi     = {10.3390/biomedinformatics6060112},
  url     = {https://www.mdpi.com/2673-7426/6/6/112}
}`,
    relatedProjectSlug: 'bbb-permeability-prediction',
    _evidence: 'Verified via Crossref API and HTTP 200 check on https://www.mdpi.com/2673-7426/6/6/112.',
  },
  {
    id: 'groundsense-preprint-2026',
    title:
      'Climate-to-Storage: Leakage-Controlled ConvLSTM Forecasting of GRACE-Derived Terrestrial Water Storage over Tamil Nadu, India',
    authors: ['Rohit P', 'Amirthalakshmi T M', 'Rahul S G'],
    highlightAuthor: 'Rohit P',
    venue: 'Research Square',
    venueDetail: 'Preprint · In Review (not yet peer-reviewed)',
    year: 2026,
    publishedDate: '2026-11-11',
    status: 'Preprint',
    abstract:
      'Examines how month-ahead forecasting skill for GRACE and GRACE Follow-On mascon terrestrial water storage (238 months, 2002–2024) over Tamil Nadu depends on storage memory and leakage control. Using five TerraClimate variables, observation-interval dating (avoiding misdating 81 of 238 fields), training-only masks/statistics, and 14 automated leakage checks, a ConvLSTM predicted next-month storage from 18 months of climate alone (Model B) or with the latest storage field added (Model A).',
    methodology:
      'Spatiotemporal ConvLSTM forecasting with observation-interval dating, training-only preprocessing masks, 14 automated leakage guards, and explicit persistence/climatology/Random Forest baselines.',
    keyFindings: [
      'Model B (climate only) achieved RMSE 7.84 cm versus 12.76 cm (climatology) and 12.26 cm (Random Forest), but persistence was more accurate (5.12 cm) with anomaly correlation 0.365.',
      'Approximately 94% of Model B’s gain over climatology came from correcting bias during an unusually wet period.',
      'Model A (climate + latest storage) reached RMSE 4.52 cm, not statistically distinguishable from persistence (p = 0.374; low power).',
    ],
    doi: '10.21203/rs.3.rs-11340997/v1',
    url: 'https://www.researchsquare.com/article/rs-11340997/v1',
    codeUrl: 'https://github.com/Rohit-24-web/Groundsense_V2_1',
    bibtex: `@article{rohit2026groundsense,
  title   = {Climate-to-Storage: Leakage-Controlled ConvLSTM Forecasting of GRACE-Derived Terrestrial Water Storage over Tamil Nadu, India},
  author  = {P, Rohit and T M, Amirthalakshmi and S G, Rahul},
  journal = {Research Square},
  year    = {2026},
  note    = {Preprint, not yet peer-reviewed},
  doi     = {10.21203/rs.3.rs-11340997/v1},
  url     = {https://www.researchsquare.com/article/rs-11340997/v1}
}`,
    relatedProjectSlug: 'groundsense',
    _evidence: 'Verified via Crossref API and HTTP 200 check on Research Square.',
  },
  {
    id: 'ecg-make-under-review-2026',
    title:
      'What Do Uncertainty Scores Detect Under ECG Dataset Shift? A Confound-Aware Benchmark of Uncertainty and Feature-Space Detectors',
    authors: ['Rohit P', 'Rithikkaa S. J.', 'Amirthalakshmi T. M.', 'Rahul S. G.'],
    highlightAuthor: 'Rohit P',
    venue: 'Machine Learning and Knowledge Extraction',
    venueDetail: 'MDPI · Under major revision (not yet accepted or published)',
    year: 2026,
    status: 'Under review',
    manuscriptId: 'make-4730214',
    abstract:
      'Evaluates 11 predictive-uncertainty and feature-space shift detectors across four public ECG databases (MIT-BIH, INCART, SVDB, PTB-XL) plus SNGP while controlling for three nuisance confounders: class-composition shifts, preprocessing mismatches, and same-patient train/test overlap. Also evaluates causal vs. non-causal RR-interval models and temporal context under a frozen revision protocol (R1-2026.12.03).',
    methodology:
      'Frozen-protocol multi-database benchmark with one-factor preprocessing shift ladder (E6), 2,000-resample record-level cluster bootstrap, Holm–Bonferroni correction, and per-record error diagnosis.',
    keyFindings: [
      'Uncertainty scores rank misclassified beats above correct beats on INCART and SVDB (error-detection AUROC up to 0.94).',
      '81.2% of missed S beats in DS-2 trace to Record 232 (77.6% S-beat prevalence breaks record-level RR normalization); 93.3% of missed F beats trace to Record 213.',
      'Causal RR baseline (C_rr_causal) reached 0.5071 CV macro-F1; temporal context did not significantly improve over it in DS-1 CV (-0.020, Holm p = 0.57) or DS-2 (+0.025, Holm p = 1.0).',
    ],
    figshareUrl: 'https://doi.org/10.6084/m9.figshare.35364391',
    codeUrl: 'https://github.com/Rohit-24-web/ECG-Uncertainty-Dataset-Shift',
    bibtex: `@unpublished{rohit2026ecg_shift,
  title  = {What Do Uncertainty Scores Detect Under ECG Dataset Shift? A Confound-Aware Benchmark of Uncertainty and Feature-Space Detectors},
  author = {P, Rohit and S. J., Rithikkaa and T. M., Amirthalakshmi and S. G., Rahul},
  year   = {2026},
  note   = {Submitted to Machine Learning and Knowledge Extraction (MDPI), Manuscript ID make-4730214; under major revision, not yet accepted or published},
  url    = {https://github.com/Rohit-24-web/ECG-Uncertainty-Dataset-Shift}
}`,
    relatedProjectSlug: 'ecg-uncertainty-dataset-shift',
    _evidence:
      'Status and figures verified from public README, CITATION.cff, and Figshare API (article 35364391).',
  },
];

export const researchArtifacts: ResearchArtifact[] = [
  {
    id: 'figshare-ecg-35364391',
    title:
      'ECG Uncertainty & Dataset Shift — Experimental Results and Reproducibility Materials',
    type: 'Reproducibility Package',
    year: 2026,
    releasedDate: '2026-12-18',
    version: 'v1.0.3',
    description:
      'Contains source code, evaluation configurations, summary CSV tables, and 750 indexed Revision R1 prediction files distributed as 52 SHA-256-verified sub-archives with reconstruction script.',
    doi: '10.6084/m9.figshare.35364391',
    url: 'https://doi.org/10.6084/m9.figshare.35364391',
    license: 'MIT (code) · CC BY 4.0 (tables)',
    sizeNote: '~1.27 GiB prediction archives',
    relatedPublicationId: 'ecg-make-under-review-2026',
    _evidence: 'Verified via Figshare API v2 article 35364391.',
  },
  {
    id: 'groundsense-notebooks-v2',
    title: 'GroundSense V2 Notebooks, Spatial Maps & Ablation Figures',
    type: 'Notebook & Figures',
    year: 2026,
    releasedDate: '2026-10-20',
    description:
      'Public Kaggle notebook, project archive, and 20+ generated evaluation plots including drought extent maps, ablation figures, baseline comparisons, NSE/RMSE/MAE maps, and alignment diagnostics.',
    url: 'https://github.com/Rohit-24-web/Groundsense_V2_1',
    relatedPublicationId: 'groundsense-preprint-2026',
    _evidence: 'Verified via GitHub API Rohit-24-web/Groundsense_V2_1.',
  },
];
