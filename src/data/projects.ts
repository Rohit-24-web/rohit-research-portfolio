import type { Project, ProjectCategory } from '../types/portfolio';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Machine Learning',
  'Healthcare AI',
  'Computer Vision',
  'Data Engineering',
  'Embedded Systems',
  'Research',
  'Web & Mobile',
];

export const projects: Project[] = [
  {
    id: 'groundsense',
    index: '01',
    slug: 'groundsense',
    title: 'GroundSense',
    shortTitle: 'GroundSense',
    domain: 'Climate Data · Remote Sensing',
    categories: ['Research', 'Machine Learning', 'Data Engineering'],
    year: 2026,
    status: 'Preprint',
    verificationStatus: 'verified-public',
    summary:
      'Leakage-controlled ConvLSTM forecasting of GRACE and GRACE-FO terrestrial water storage over Tamil Nadu using TerraClimate forcing and strict persistence baselines.',
    technology: ['Python', 'ConvLSTM', 'GRACE / GRACE-FO', 'TerraClimate', 'Google Earth Engine'],
    objective:
      'Evaluate how much next-month skill a spatiotemporal ConvLSTM gains from climate forcing alone versus recent storage memory when forecasting groundwater and terrestrial water storage across Tamil Nadu.',
    problemStatement:
      'Deep learning forecasts of satellite gravimetry frequently report strong scores without controlling for temporal leakage, observation-interval misdating, or autocorrelation that makes persistence difficult to beat.',
    motivation:
      'Reliable seasonal water-storage assessment matters for drought preparedness in peninsular India, but inflated ML claims mislead downstream hydrological planning.',
    approach:
      'Built a leakage-controlled forecasting pipeline covering 238 months (2002–2024) of GRACE/GRACE-FO mascon records paired with five TerraClimate variables. Each satellite field was dated from its actual observation interval rather than sequential count indexing.',
    methodology: [
      'Observation-interval dating for all 238 monthly GRACE/GRACE-FO fields (avoiding misdating 81 fields under count-based indexing).',
      'Training-only spatial masks, normalization statistics, and 14 automated leakage assertions prior to evaluation.',
      'Two ConvLSTM formulations: Model B (18 months of climate forcing only) and Model A (climate forcing plus the latest observed storage field).',
      'Benchmarked against climatology, Random Forest, and lag-1 persistence over 19 withheld test months.',
    ],
    datasets: [
      {
        name: 'GRACE & GRACE-FO Mascon TWS',
        source: 'Satellite gravimetry record',
        scale: '238 monthly fields (2002–2024), Tamil Nadu',
        notes: 'Dated by true observation interval to prevent misalignment across mission gaps.',
      },
      {
        name: 'TerraClimate',
        source: 'Gridded climate reanalysis (Google Earth Engine workflow)',
        scale: '5 climate variables over 18-month lookback windows',
      },
    ],
    architectureOverview:
      'Spatial climate and storage grids pass through training-only normalization and masking into a ConvLSTM forecasting head evaluated strictly on withheld future months with automated leakage checks.',
    architectureDiagram: [
      { stage: 'Ingest', detail: 'GRACE / GRACE-FO mascons + 5 TerraClimate fields', tag: 'GEE' },
      { stage: 'Date Align', detail: 'Observation-interval dating (fixes 81/238 shifts)', tag: 'QA' },
      { stage: 'Guardrails', detail: 'Train-only masks & 14 automated leakage checks', tag: 'Split' },
      { stage: 'Forecast', detail: 'ConvLSTM: Model B (climate) vs. Model A (+storage)', tag: 'Model' },
      { stage: 'Benchmark', detail: 'Compare vs. climatology, RF, and persistence', tag: 'Eval' },
    ],
    evaluationMetrics: ['RMSE (cm)', 'Anomaly correlation', 'Climatology bias decomposition', 'Paired significance vs. persistence'],
    verifiedOutcomes: [
      { label: 'Model B RMSE', value: '7.84 cm', context: 'Climate-only ConvLSTM (19 withheld months)' },
      { label: 'Persistence RMSE', value: '5.12 cm', context: 'Outperformed climate-only Model B' },
      { label: 'Model A RMSE', value: '4.52 cm', context: 'Climate + storage; p = 0.374 vs. persistence' },
      { label: 'Anomaly Corr.', value: '0.365', context: 'Model B (~94% gain over climatology was bias correction)' },
    ],
    comparisonTable: {
      caption: 'Next-month terrestrial water storage RMSE over 19 withheld months (from Research Square preprint abstract)',
      headers: ['Model / Baseline', 'Inputs', 'RMSE (cm)', 'Finding'],
      rows: [
        { label: 'Climatology', values: ['Historical monthly mean', '12.76', 'Reference baseline'] },
        { label: 'Random Forest', values: ['Climate features', '12.26', 'Marginal gain over climatology'] },
        { label: 'ConvLSTM (Model B)', values: ['18 mo climate only', '7.84', 'Anomaly r = 0.365; ~94% gain from bias correction'] },
        { label: 'Persistence', values: ['Latest storage field', '5.12', 'Stronger than climate-only deep model'] },
        { label: 'ConvLSTM (Model A)', values: ['Climate + latest storage', '4.52', 'p = 0.374 vs. persistence (low power)'], highlight: true },
      ],
      note: 'Reported values are taken verbatim from the Research Square preprint abstract (DOI 10.21203/rs.3.rs-11340997/v1).',
    },
    individualContribution:
      'First author on the Research Square preprint; built the Kaggle notebook workflow, spatial diagnostic plots, and leakage-controlled evaluation pipeline.',
    limitations: [
      'Small withheld horizon (19 months) limits statistical power when comparing Model A against persistence.',
      'Preprint is currently in review and has not completed peer review.',
      'Climate forcing alone provides limited month-ahead anomaly information relative to storage autocorrelation.',
    ],
    reproducibility:
      'Public Kaggle notebook, project zip archive, and 20+ evaluation/spatial figures are archived on GitHub under Groundsense_V2_1.',
    links: [
      { label: 'Preprint (DOI)', url: 'https://doi.org/10.21203/rs.3.rs-11340997/v1', kind: 'preprint' },
      { label: 'Notebooks & Figures', url: 'https://github.com/Rohit-24-web/Groundsense_V2_1', kind: 'github' },
      { label: 'Archive Repo', url: 'https://github.com/Rohit-24-web/Groundsense_V2', kind: 'github' },
    ],
    doi: '10.21203/rs.3.rs-11340997/v1',
    relatedNoteSlugs: ['convlstm-groundwater-leakage'],
    _evidence: 'Verified via Crossref 10.21203/rs.3.rs-11340997/v1 and GitHub API.',
  },
  {
    id: 'ecg-uncertainty-dataset-shift',
    index: '02',
    slug: 'ecg-uncertainty-dataset-shift',
    title: 'ECG Uncertainty Under Dataset Shift',
    shortTitle: 'ECG Shift Benchmark',
    domain: 'Healthcare AI · Biomedical Signals',
    categories: ['Healthcare AI', 'Machine Learning', 'Research'],
    year: 2026,
    status: 'Under review',
    verificationStatus: 'verified-public',
    summary:
      'Confound-aware benchmark evaluating 11 predictive-uncertainty and feature-space shift detectors plus SNGP across four public ECG databases under a frozen revision protocol.',
    technology: ['Python', 'PyTorch', 'MC Dropout', 'Deep Ensembles', 'Mahalanobis / kNN', 'PhysioNet'],
    objective:
      'Determine what uncertainty and feature-space out-of-distribution scores actually detect under ECG dataset shift once class composition, preprocessing mismatches, and same-patient overlap are controlled.',
    problemStatement:
      'Deep ECG classifiers report >98% accuracy on standard splits yet degrade sharply across unseen patients and hospitals. Prior OOD evaluations frequently conflate genuine distribution shift with minority-class prevalence or pipeline mismatches.',
    approach:
      'Designed a frozen-protocol benchmark (R1-2026.12.03) across MIT-BIH, INCART, SVDB, and PTB-XL with a one-factor preprocessing shift ladder (E6), causal vs. non-causal RR-interval experiments (E1–E5), and per-record error diagnosis.',
    methodology: [
      '4th-order zero-phase Butterworth filter (0.5–40 Hz), polyphase resampling to 125 Hz, 1.2× median RR window padded to 187 samples, and per-beat [0, 1] scaling.',
      'Evaluated 11 shift scores across 4 families (softmax, MC dropout, deep ensembles + last-layer Laplace, Mahalanobis/kNN/GDA) plus SNGP.',
      'Two-level record-level cluster bootstrap (2,000 resamples for classification, 1,000 for detection AUROC) with Holm–Bonferroni correction.',
      'Controlled comparisons: DS-1 5-fold CV, DS-1→DS-2 (10 seeds), swapped DS-2→DS-1 (5 seeds), Pan–Tompkins cross-checks, and dataset aggregation.',
    ],
    datasets: [
      { name: 'MIT-BIH Arrhythmia (mitdb)', source: 'PhysioNet', license: 'ODC-By v1.0', notes: 'DS-1/DS-2 splits and same-patient preprocessing controls (records 201/202 share a patient).' },
      { name: 'St Petersburg INCART (incartdb)', source: 'PhysioNet', scale: '75 records, 32 patients', license: 'ODC-By v1.0' },
      { name: 'MIT-BIH Supraventricular (svdb)', source: 'PhysioNet', scale: '78 records', license: 'ODC-By v1.0' },
      { name: 'PTB-XL (ptb-xl)', source: 'PhysioNet', scale: '1,859 records / 9,295 Lead II beats', license: 'CC BY 4.0', notes: 'Unlabelled at beat level; used for shift detection plus 931 normal-sinus-rhythm controls.' },
      { name: 'Kaggle MIT-BIH Heartbeat Mirror', source: 'Kaggle', license: 'Unknown', notes: 'Same-patient 5-class benchmark reference only.' },
    ],
    architectureOverview:
      'Multi-database waveform ingestion feeds a standardized Butterworth + RR-window pipeline into CNN/ResNet/BiLSTM/ECGNet architectures, branched to 11 shift detectors, bootstrap evaluation, and SHA-256-archived prediction outputs.',
    architectureDiagram: [
      { stage: 'Databases', detail: 'MIT-BIH · INCART · SVDB · PTB-XL', tag: 'PhysioNet' },
      { stage: 'Preprocess', detail: '0.5–40 Hz Butterworth · 125 Hz · 187 samples', tag: 'DSP' },
      { stage: 'Models', detail: 'PlainCNN1D · ResNet1D · BiLSTM · ECGNet · SNGP', tag: 'Train' },
      { stage: 'Detectors', detail: 'Softmax · MC Dropout · Ensembles · Laplace · kNN/Maha', tag: '11 Scores' },
      { stage: 'Statistics', detail: 'Record-cluster bootstrap + Holm–Bonferroni', tag: 'Eval' },
    ],
    verifiedOutcomes: [
      { label: 'Error-Det. AUROC', value: 'up to 0.94', context: 'Ranking misclassified vs. correct beats (INCART / SVDB)' },
      { label: 'Causal RR CV F1', value: '0.5071', context: 'C_rr_causal macro-F1 on DS-1 5-fold CV (E1)' },
      { label: 'Record 232 Share', value: '81.2%', context: 'Of missed S beats in DS-2 (77.6% S prevalence)' },
      { label: 'Record 213 Share', value: '93.3%', context: 'Of missed F beats in DS-2' },
    ],
    individualContribution:
      'Lead author of the manuscript under major revision (make-4730214); maintains the public GitHub repository, frozen revision scripts, and Figshare v1.0.3 reproducibility archive.',
    limitations: [
      'Under major revision at MDPI MAKE — not yet accepted or published.',
      'MIT-BIH records 201 and 202 belong to the same patient across DS-1 and DS-2; INCART spans 75 records across 32 patients.',
      'Temporal context did not significantly outperform C_rr_causal on DS-1 CV (-0.020, Holm p = 0.57) or DS-2 (+0.025, Holm p = 1.0).',
      'PTB-XL lacks beat-level ground truth labels; no part of this work is clinically validated or deployment-ready.',
    ],
    reproducibility:
      'Release v1.0.3 synchronizes code (MIT) and summary tables (CC BY 4.0) with 750 indexed Revision R1 prediction files (~1.27 GiB across 52 SHA-256-verified zip sub-archives on Figshare).',
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/ECG-Uncertainty-Dataset-Shift', kind: 'github' },
      { label: 'Figshare Dataset (DOI)', url: 'https://doi.org/10.6084/m9.figshare.35364391', kind: 'dataset' },
    ],
    doi: '10.6084/m9.figshare.35364391',
    relatedNoteSlugs: ['patient-independent-ecg-evaluation', 'ml-evaluation-shift-metrics'],
    _evidence: 'Verified via GitHub README, CITATION.cff, RESULTS_INDEX.csv, and Figshare API v2 article 35364391.',
  },
  {
    id: 'bbb-permeability-prediction',
    index: '03',
    slug: 'bbb-permeability-prediction',
    title: 'Blood–Brain Barrier Permeability Prediction',
    shortTitle: 'BBB Permeability',
    domain: 'Healthcare AI · Cheminformatics',
    categories: ['Healthcare AI', 'Machine Learning', 'Research'],
    year: 2026,
    status: 'Published',
    verificationStatus: 'verified-public',
    summary:
      'Peer-reviewed BioMedInformatics study showing molecular fingerprint–descriptor fusion improves scaffold-stratified external BBB permeability ranking across learners.',
    technology: ['Cheminformatics', 'Circular Fingerprints', 'Tree Ensembles', 'Tanimoto SVM'],
    objective:
      'Test whether concatenating 2048-bit circular fingerprints with ten physicochemical descriptors carries complementary information for BBB permeability prediction, and whether gains survive changes in learning algorithm.',
    problemStatement:
      'Single-algorithm benchmarks on small internal splits often fail to separate whether gains come from molecular representation, algorithm family, or scaffold memorization.',
    approach:
      'Compared three representations (2048-bit circular fingerprints, 10 physicochemical descriptors, and their concatenation) across two tree ensembles and a Tanimoto-kernel SVM under a unified protocol, then validated externally on 2,201 scaffold-disjoint compounds.',
    methodology: [
      'Curated training/internal pool of 2,039 molecules (248-molecule internal test split).',
      'External validation on 2,201 compounds sharing no molecular skeleton with training data.',
      'Robustness sweeps across feature subsampling, structural standardization, and replication in a second software environment.',
    ],
    datasets: [
      { name: 'Curated BBB Training/Internal Set', scale: '2,039 molecules (248-molecule internal test set)' },
      { name: 'Scaffold-Disjoint External Validation Set', scale: '2,201 external compounds' },
    ],
    architectureOverview:
      'Standardized chemical structures branch into circular fingerprint encoding and physicochemical descriptors, evaluated individually and concatenated across tree ensembles and a Tanimoto-kernel SVM on external scaffolds.',
    architectureDiagram: [
      { stage: 'Standardize', detail: '2,039 curated molecules + 2,201 external', tag: 'Chem' },
      { stage: 'Represent', detail: '2048-bit fingerprints ⊕ 10 physicochemical descriptors', tag: 'Fusion' },
      { stage: 'Learners', detail: 'Two tree ensembles + Tanimoto-kernel SVM', tag: '3 Models' },
      { stage: 'Stress Test', detail: 'Subsampling sweep · 2nd software environment', tag: 'Robust' },
      { stage: 'Validate', detail: 'Scaffold-stratified external ROC-AUC', tag: 'External' },
    ],
    verifiedOutcomes: [
      { label: 'External ROC-AUC', value: '0.782', context: '95% CI 0.763–0.801 (best fused configuration)' },
      { label: 'Unseen Scaffolds', value: '0.740', context: 'External ROC-AUC on scaffolds absent from training' },
      { label: 'External Cohort', value: '2,201', context: 'Compounds sharing no skeleton with training' },
    ],
    individualContribution:
      'Co-author (second author) with Rithikkaa Suresh Jyothi Bai, Rahul Sanmugam Gopi, and Amirthalakshmi Thirumalai Maadapoosi at Amrita Vishwa Vidyapeetham, Chennai.',
    limitations: [
      'The 248-molecule internal test set lacked power to separate most tested models.',
      'Performance drops from 0.782 to 0.740 on compounds with entirely unseen scaffolds, highlighting generalization gaps.',
    ],
    links: [
      { label: 'Published Paper (MDPI)', url: 'https://www.mdpi.com/2673-7426/6/6/112', kind: 'paper' },
      { label: 'DOI', url: 'https://doi.org/10.3390/biomedinformatics6060112', kind: 'paper' },
    ],
    doi: '10.3390/biomedinformatics6060112',
    _evidence: 'Verified via Crossref API (10.3390/biomedinformatics6060112) and MDPI HTTP 200.',
  },
  {
    id: 'ai-resume-gap-analyzer',
    index: '04',
    slug: 'ai-resume-gap-analyzer',
    title: 'AI Resume Gap Analyzer',
    shortTitle: 'Resume Gap Analyzer',
    domain: 'Artificial Intelligence · Web App',
    categories: ['Web & Mobile', 'Machine Learning'],
    year: 2026,
    status: 'Completed',
    verificationStatus: 'verified-public',
    summary:
      'Edge-deployed React/Vite frontend paired with a FastAPI/Vercel serverless backend parsing resumes, matching skills with RapidFuzz and Gemini, and retrieving YouTube learning resources.',
    technology: ['React', 'Vite', 'FastAPI', 'Gemini API', 'RapidFuzz', 'YouTube Data API v3', 'Cloudflare Pages', 'Vercel'],
    objective:
      'Compare unstructured PDF resumes against target job descriptions, identify missing skills via structured extraction and fuzzy matching, and surface targeted study resources.',
    approach:
      'Separated a static Cloudflare Pages frontend from stateless FastAPI handlers on Vercel. Uses pdfplumber for text extraction, Google Gemini for structured skill extraction, RapidFuzz for gap scoring, and YouTube Data API v3 for learning links.',
    architectureOverview:
      'Browser uploads resume text/PDF to the FastAPI endpoint, which extracts structured JSON skills via Gemini, scores overlap with RapidFuzz, and returns matched/missing skills plus study links.',
    architectureDiagram: [
      { stage: 'Frontend', detail: 'React + Vite static app on Cloudflare Pages', tag: 'Edge' },
      { stage: 'API', detail: 'FastAPI serverless handlers on Vercel', tag: 'REST' },
      { stage: 'Extract', detail: 'pdfplumber + Gemini structured JSON parsing', tag: 'LLM' },
      { stage: 'Match', detail: 'RapidFuzz fuzzy matching & gap scoring', tag: 'NLP' },
      { stage: 'Roadmap', detail: 'YouTube Data API v3 tutorial lookup', tag: 'Output' },
    ],
    limitations: [
      'Skill extraction quality depends on upstream Gemini API availability and prompt structure.',
      'Backend deployment URL is configured outside the public README; frontend live URL returns HTTP 200.',
    ],
    links: [
      { label: 'Live Application', url: 'https://ai-resume-analyzer-5xx.pages.dev/', kind: 'demo' },
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/ai-resume-analyzer', kind: 'github' },
    ],
    _evidence: 'Verified via GitHub README/file tree and HTTP 200 check on https://ai-resume-analyzer-5xx.pages.dev/.',
  },
  {
    id: 'eeg-adhd-classifier',
    index: '05',
    slug: 'eeg-adhd-classifier',
    title: 'EEG ADHD Classifier',
    shortTitle: 'EEG ADHD Classifier',
    domain: 'Healthcare AI · Biomedical Signals',
    categories: ['Healthcare AI', 'Machine Learning', 'Research'],
    year: 2026,
    status: 'Completed',
    verificationStatus: 'verified-public',
    summary:
      'Log-Mel spectrogram and 2D CNN pipeline for classifying EEG recordings of ADHD and control children using the public IEEE DataPort dataset.',
    technology: ['Python', 'TensorFlow / Keras', '2D CNN', 'Log-Mel Spectrograms', 'scikit-learn'],
    objective:
      'Build an objective signal-processing and convolutional classification pipeline to distinguish ADHD and control EEG recordings using time-frequency representations.',
    approach:
      'Transforms raw EEG channels from the IEEE DataPort ADHD/Control dataset into Log-Mel spectrograms and trains a 2D Conv2D network (Conv2D 32 → Conv2D 64 → Dense 128) for 20 epochs with batch size 16.',
    datasets: [
      {
        name: 'EEG Data for ADHD and Control Children',
        source: 'IEEE DataPort (open access)',
        url: 'https://ieee-dataport.org/open-access/eeg-data-adhd-control-children',
      },
    ],
    architectureOverview:
      'Raw EEG signals are mapped into Log-Mel spectrogram tensors and passed to stacked 2D convolution and max-pooling layers before dense classification.',
    architectureDiagram: [
      { stage: 'EEG Data', detail: 'IEEE DataPort ADHD & control recordings', tag: 'Input' },
      { stage: 'Transform', detail: 'Log-Mel spectrogram time-frequency features', tag: 'DSP' },
      { stage: 'CNN', detail: 'Conv2D(32) → Conv2D(64) → Dense(128)', tag: 'Keras' },
      { stage: 'Evaluate', detail: '80/20 split (random_state=42), 20 epochs', tag: 'Test' },
    ],
    limitations: [
      'The public training script uses a random 80/20 train_test_split rather than a subject-independent split, which can overestimate clinical generalization.',
      'Exact sampling-rate, segmentation-window, and STFT parameters are not included in the published script snapshot and are omitted rather than assumed.',
      'Research prototype only; not clinically validated.',
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/ADHD_DETECTION_USING_CNN_DL_MODEL', kind: 'github' },
      { label: 'IEEE DataPort Dataset', url: 'https://ieee-dataport.org/open-access/eeg-data-adhd-control-children', kind: 'dataset' },
    ],
    relatedNoteSlugs: ['eeg-log-mel-spectrograms', 'patient-independent-ecg-evaluation'],
    _evidence: 'Verified directly from ADHD_DETECTION_USING_CNN_DL_MODEL README and ADHD_CODE_.txt.',
  },
  {
    id: 'valuehealth-expense-checker',
    index: '06',
    slug: 'valuehealth-expense-checker',
    title: 'ValueHealth Expense Claim Checker',
    shortTitle: 'ValueHealth Checker',
    domain: 'Applied ML · Data Engineering',
    categories: ['Machine Learning', 'Data Engineering', 'Web & Mobile'],
    year: 2026,
    status: 'Completed',
    verificationStatus: 'verified-public',
    summary:
      'Collaborative Team 63 hackathon system combining PostgreSQL policy rules, regex/optional-LLM extraction, and a reproducible receipt classifier with abstention.',
    technology: ['Python', 'FastAPI', 'PostgreSQL', 'TF-IDF + LogReg', 'HTML/CSS/JS', 'Docker'],
    objective:
      'Review synthetic meal, cab, hotel, and train reimbursement claims against numbered policy clauses with deterministic SQL rules, explainable audit records, and safe abstention on ambiguous receipts.',
    approach:
      'Architecture separates extraction from decision logic ("the model reads bills; code decides"). PostgreSQL stores employee registers, duplicate checks, and full-text policy retrieval. Individual PRs focused on QA, the dashboard, and reproducible classifier evaluation.',
    datasets: [
      {
        name: 'Synthetic Receipt Description Split (PR #7)',
        scale: '650 rows: train 350 · val 150 · test 150 (seed=6302)',
        notes: 'Strict zero-overlap partitioning across id, group, vendor_family, template, and normalized description; zero sealed hackathon data accessed.',
      },
    ],
    verifiedOutcomes: [
      { label: 'TF-IDF + LogReg F1', value: '0.9086', context: 'Macro F1 on held-back synthetic test split (vs. 0.6951 baseline)' },
      { label: 'Known Coverage', value: '84.0%', context: '105/125 answered; 100% accuracy among answered' },
      { label: 'Ambiguity Abstain', value: '96.0%', context: '24/25 ambiguous examples correctly abstained' },
      { label: 'Median Latency', value: '0.162 ms', context: 'Pure Python stdlib inference (p95: 0.374 ms)' },
    ],
    comparisonTable: {
      caption: 'Held-back synthetic receipt classifier test split (125 known + 25 ambiguous rows, from docs/model-card.md)',
      headers: ['Model', 'Macro F1', 'Coverage', 'Answered Acc.', 'Abstention'],
      rows: [
        { label: 'receipt-nb-v1 (production baseline)', values: ['0.6951', '59.2%', '100.0%', '100.0%'] },
        { label: 'candidate-mnb-v2', values: ['0.7424', '65.6%', '100.0%', '96.0%'] },
        { label: 'candidate-tfidf-logreg-v1', values: ['0.9086', '84.0%', '100.0%', '96.0%'], highlight: true },
      ],
      note: 'receipt-nb-v1 remains the active production baseline in src/classifier.py; candidate models were evaluated independently in Rohit’s PR #7.',
    },
    individualContribution:
      'Authored merged PR #5 (QA boundary/API/DB tests, empty POLICY_VERSION & header extractor fixes, docs), PR #6 (zero-build FastAPI dashboard + integration tests), and PR #7 (leakage-checked classifier pipeline, evaluation, and model card). Base extractor, PostgreSQL schema, policy v2, and sealed test evaluations were built by teammates.',
    limitations: [
      'Candidate TF-IDF+LogReg classifier was validated on a seeded synthetic generator (seed=6302) and has not replaced the baseline in production.',
      'Team-wide hard-test evaluation showed regex extraction degrades on unseen receipt label formats prior to vocabulary generalization.',
    ],
    links: [
      { label: 'Team Repository', url: 'https://github.com/Varun-2311/Team-63_ValueHealth', kind: 'github' },
    ],
    _evidence: 'Verified via GitHub REST API commits, PRs #5/#6/#7, AI_USAGE.md, and docs/model-card.md.',
  },
  {
    id: 'dysarthria-encryption-key-detection',
    index: '07',
    slug: 'dysarthria-encryption-key-detection',
    title: 'Encrypted Dysarthric Speech Key Detection',
    shortTitle: 'Dysarthric Speech 1D CNN',
    domain: 'Healthcare AI · Speech Security',
    categories: ['Healthcare AI', 'Machine Learning', 'Research'],
    year: 2026,
    status: 'Active',
    verificationStatus: 'verified-public',
    summary:
      '1D CNN pipeline exploring encryption-key classification directly from compressed and encrypted dysarthric speech signals.',
    technology: ['Python', '1D CNN', 'Audio Signal Processing', 'Google Colab'],
    objective:
      'Investigate whether a one-dimensional convolutional neural network can classify encryption keys from compressed and encrypted dysarthric speech waveforms.',
    approach:
      'Ingests dysarthric speech recordings, applies compression and encryption transforms, and feeds the processed 1D signal sequences into a convolutional neural network for key classification.',
    architectureDiagram: [
      { stage: 'Speech', detail: 'Dysarthric audio signal ingestion', tag: 'Audio' },
      { stage: 'Transform', detail: 'Compression and encryption stage', tag: 'Crypto' },
      { stage: '1D CNN', detail: 'One-dimensional convolutional classifier', tag: 'DL' },
      { stage: 'Classify', detail: 'Predicted encryption key class', tag: 'Output' },
    ],
    limitations: [
      'Public repository currently provides the overview README and Colab PDF; quantitative benchmark metrics, dataset license, and reconstruction evaluations are not yet documented publicly.',
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/ENCRYPTION_KEY_DETECTION', kind: 'github' },
    ],
    _evidence: 'Verified via GitHub API Rohit-24-web/ENCRYPTION_KEY_DETECTION.',
  },
  {
    id: 'smart-nutri-tracker',
    index: '08',
    slug: 'smart-nutri-tracker',
    title: 'Smart Nutri Tracker (FoodDetector)',
    shortTitle: 'Smart Nutri Tracker',
    domain: 'Mobile Development · Computer Vision',
    categories: ['Web & Mobile', 'Computer Vision', 'Machine Learning'],
    year: 2026,
    status: 'Active',
    verificationStatus: 'verified-public',
    summary:
      'React Native / Expo mobile application for capturing meal photos and estimating macronutrients via structured JSON responses from the Google Gemini API.',
    technology: ['TypeScript', 'React Native', 'Expo 54', 'Gemini API', 'AsyncStorage'],
    objective:
      'Reduce manual friction in daily meal logging by estimating food items, portions, and macronutrients from smartphone camera captures.',
    approach:
      'Captures or selects meal images with expo-camera and expo-image-picker, sends them to the Google Gemini API (@google/generative-ai) with a strict JSON response schema (portionSize, calories, protein, carbs, fats), and persists daily summaries locally with AsyncStorage.',
    limitations: [
      'Uses an external pretrained multimodal API (Google Gemini) for food recognition rather than a custom-trained computer vision model.',
      'Nutritional estimates are model approximations and are not verified dietary measurements.',
      'Listed together with FoodDetector pending confirmation on whether they are distinct projects.',
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/Smart-nutri-tracker', kind: 'github' },
    ],
    _evidence: 'Verified via package.json and src/services/aiService.ts schema header on GitHub.',
  },
  {
    id: 'predictive-network-handover',
    index: '09',
    slug: 'predictive-network-handover',
    title: 'Predictive Network Handover',
    shortTitle: 'Network Handover',
    domain: 'Machine Learning · Communications',
    categories: ['Machine Learning', 'Embedded Systems', 'Web & Mobile'],
    year: 2026,
    status: 'Prototype',
    verificationStatus: 'verified-public',
    summary:
      'Full-stack prototype combining an Android telemetry client, inference backend, and monitoring dashboard to study proactive cellular/Wi-Fi handover decisions.',
    technology: ['Android', 'FastAPI / Python', 'Web Dashboard', 'RF Telemetry (RSRP/RSRQ/SINR)'],
    objective:
      'Replace purely reactive signal-threshold handovers with proactive forecasting over mobile telemetry (RSRP, RSRQ, SINR, CQI, jitter, and mobility indicators) to reduce ping-pong switching.',
    approach:
      'Structures the system as a three-tier loop: an Android client collecting channel-quality telemetry, a backend server evaluating handover decisions, and a live web dashboard visualizing transitions and link metrics.',
    architectureDiagram: [
      { stage: 'Android', detail: 'Collects RSRP, RSRQ, SINR, CQI & latency', tag: 'Client' },
      { stage: 'Backend', detail: 'Evaluates proactive handover triggers', tag: 'API' },
      { stage: 'Dashboard', detail: 'Displays handover events & telemetry trends', tag: 'Web' },
    ],
    limitations: [
      'Prototype architecture without publicly posted field-trial handover failure rate or interruption-time measurements.',
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/predictive_network_handover', kind: 'github' },
    ],
    _evidence: 'Verified via GitHub API Rohit-24-web/predictive_network_handover.',
  },
  {
    id: 'memristor-neuromorphic-fes',
    index: '10',
    slug: 'memristor-neuromorphic-fes',
    title: 'Memristor Neuromorphic FES',
    shortTitle: 'Memristor FES',
    domain: 'Neuromorphic Computing · Biomedical',
    categories: ['Embedded Systems', 'Healthcare AI', 'Research'],
    year: 2025,
    status: 'Simulation',
    verificationStatus: 'user-reported',
    summary:
      'LTspice circuit-simulation research prototype investigating memristor-based adaptive control concepts for functional electrical stimulation in paralysis rehabilitation research.',
    technology: ['LTspice', 'Memristor Modeling', 'Analog Circuit Simulation', 'FES'],
    objective:
      'Model neuromorphic memristor circuit behavior in LTspice to explore low-power adaptive stimulation control concepts for rehabilitation engineering research.',
    approach:
      'Circuit-level simulation study evaluating resistive-switching behavior and control topologies strictly in an offline simulation environment.',
    limitations: [
      'Simulation and research prototype only — no clinical effectiveness, medical validation, animal testing, or patient trials have been conducted.',
      'Circuit schematics, netlists, and simulation traces are not yet published in a public repository.',
    ],
    links: [],
    relatedNoteSlugs: ['memristor-circuit-simulation'],
    _evidence: 'User-provided project inventory; no public repository verified.',
  },
  {
    id: 'gsm-900-spectrum-analysis',
    index: '11',
    slug: 'gsm-900-spectrum-analysis',
    title: '900 MHz GSM Spectrum Analysis',
    shortTitle: '900 MHz SDR Analysis',
    domain: 'Software-Defined Radio · Comms',
    categories: ['Embedded Systems', 'Research'],
    year: 2025,
    status: 'Prototype',
    verificationStatus: 'user-reported',
    summary:
      'Academic RF spectrum observation and educational signal-processing setup using ADALM-PLUTO SDR and GNU Radio Companion in the 900 MHz band.',
    technology: ['ADALM-PLUTO SDR', 'GNU Radio Companion', 'RF Spectrum Analysis', 'DSP'],
    objective:
      'Study physical-layer RF spectrum behavior, channelization, and waterfall visualization in the 900 MHz band using software-defined radio instrumentation.',
    approach:
      'Flowgraph-based passive spectrum visualization and educational signal analysis in GNU Radio Companion using authorized test signals and broadcast spectrum observation only.',
    limitations: [
      'Scoped strictly to lawful, educational RF spectrum observation and DSP visualization; excludes interception or decoding of private communications.',
      'Flowgraph files and measurement captures are not yet hosted publicly.',
    ],
    links: [],
    relatedNoteSlugs: ['sdr-spectrum-observation'],
    _evidence: 'User-provided project inventory; framed responsibly per academic SDR guidelines.',
  },
  {
    id: 'dual-axis-solar-tracker',
    index: '12',
    slug: 'dual-axis-solar-tracker',
    title: 'Dual-Axis Solar Tracker',
    shortTitle: 'Dual-Axis Solar',
    domain: 'Embedded Systems · Renewable Energy',
    categories: ['Embedded Systems'],
    year: 2025,
    status: 'Prototype',
    verificationStatus: 'user-reported',
    summary:
      'Embedded ESP32 and Arduino dual-axis solar tracking hardware prototype paired with a wavelength efficiency study.',
    technology: ['ESP32', 'Arduino', 'C / C++', 'Dual-Axis Actuation', 'Sensors'],
    objective:
      'Design a closed-loop dual-axis orientation controller using microcontrollers to keep a photovoltaic panel aligned toward peak incident irradiance.',
    approach:
      'Implemented embedded sensor sampling and actuator control across ESP32/Arduino hardware to compare tracking orientation and relative wavelength response.',
    limitations: [
      'Efficiency improvement percentages are omitted pending publication of calibrated raw irradiance and power-logging data.',
      'Source firmware and schematics are not yet available in a public repository.',
    ],
    links: [],
    relatedNoteSlugs: ['esp32-dual-axis-tracking'],
    _evidence: 'User-provided project inventory; no fabricated efficiency percentages.',
  },
  {
    id: 'insuchain-ai',
    index: '13',
    slug: 'insuchain-ai',
    title: 'InsuChainAI',
    shortTitle: 'InsuChainAI',
    domain: 'Blockchain · Smart Contracts',
    categories: ['Web & Mobile', 'Data Engineering'],
    year: 2025,
    status: 'Prototype',
    verificationStatus: 'user-reported',
    summary:
      'Smart contract prototype written in Solidity and tested in Remix IDE for structured insurance claim verification workflows.',
    technology: ['Solidity', 'Remix IDE', 'Smart Contracts', 'EVM'],
    objective:
      'Explore tamper-evident state transitions and rule-encoded verification checkpoints for insurance claim submissions on an Ethereum-compatible environment.',
    approach:
      'Authored and tested Solidity smart contracts inside Remix IDE modeling claim submission, status transitions, and verification conditions.',
    limitations: [
      'Smart contract prototype only; not audited for production deployment or main-network financial use.',
      'Contract source repository is not yet publicly linked.',
    ],
    links: [],
    _evidence: 'User-provided project inventory; no public repository verified.',
  },
  {
    id: 'ecommerce-microservices',
    index: '14',
    slug: 'ecommerce-microservices',
    title: 'E-Commerce Microservices Platform',
    shortTitle: 'E-Commerce Microservices',
    domain: 'Data Engineering · Distributed Systems',
    categories: ['Data Engineering', 'Web & Mobile'],
    year: 2026,
    status: 'Prototype',
    verificationStatus: 'verified-public',
    summary:
      'Multi-service Docker Compose backend with dedicated auth, catalog, inventory, order, and payment services backed by PostgreSQL, Redis, and RabbitMQ.',
    technology: ['Docker Compose', 'PostgreSQL 15', 'Redis 7', 'RabbitMQ 3', 'API Gateway'],
    objective:
      'Practice service decomposition, asynchronous message brokering, isolated per-service relational databases, and caching across an e-commerce workflow.',
    approach:
      'Containerized five domain services behind an API gateway and frontend, orchestrated with health-checked PostgreSQL, Redis, RabbitMQ, and an end-to-end integration script (test_flow.py).',
    architectureDiagram: [
      { stage: 'Gateway', detail: 'Routes frontend traffic across services', tag: 'HTTP' },
      { stage: 'Services', detail: 'Auth · Catalog · Inventory · Order · Payment', tag: '5 Apps' },
      { stage: 'Messaging', detail: 'RabbitMQ AMQP event broker', tag: 'Async' },
      { stage: 'Storage', detail: 'PostgreSQL 15 + Redis 7 cache', tag: 'Data' },
    ],
    limitations: [
      'Local development orchestration (Docker Compose); no README or public deployment benchmark published.',
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rohit-24-web/ecommerce_microservice', kind: 'github' },
    ],
    _evidence: 'Verified via GitHub API Rohit-24-web/ecommerce_microservice file tree and docker-compose.yml.',
  },
];
