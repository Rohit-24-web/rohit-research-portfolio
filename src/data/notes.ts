import type { TechnicalNote } from '../types/portfolio';

export const technicalNotes: TechnicalNote[] = [
  {
    id: 'note-ecg-shift',
    slug: 'patient-independent-ecg-evaluation',
    index: '01',
    title: 'Evaluating Biomedical Models Without Patient Leakage',
    summary:
      'Why random beat-level splits overestimate ECG and EEG generalization, and how record-level cluster bootstrapping isolates nuisance confounders.',
    category: 'Evaluation',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'The split-leakage trap',
        paragraphs: [
          'Physiological recordings are strongly correlated within a single patient. When beats from the same ECG recording or epochs from the same EEG session appear in both training and test sets, a convolutional network can recognize patient-specific waveform morphology rather than the underlying condition.',
          'For out-of-distribution (OOD) shift detection, the problem compounds: the reference test set looks unusually familiar compared with an external hospital database, inflating cohort-level detection AUROC even when the detector fails to isolate genuine shift.',
        ],
      },
      {
        heading: 'Three confounders to control',
        paragraphs: [
          'In cross-database ECG benchmarks, at least three nuisance factors should be separated before attributing high AUROC to shift sensitivity:',
        ],
        bullets: [
          'Class composition mismatch: rare beat classes (e.g., S, V, F) naturally carry higher predictive uncertainty than normal beats.',
          'Preprocessing mismatch: pre-segmented public mirrors and custom raw-signal pipelines introduce filtering and windowing shifts unrelated to patient physiology.',
          'Same-patient overlap: always report record-disjoint or patient-disjoint splits alongside explicit caveats where two records belong to the same individual (such as MIT-BIH records 201 and 202).',
        ],
      },
      {
        heading: 'Record-level cluster bootstrap',
        paragraphs: [
          'Beats within a recording are not independent observations. Resampling individual beats dramatically underestimates confidence-interval width. Resampling entire records (or patients where metadata permits) and applying family-wise error correction such as Holm–Bonferroni produces defensible uncertainty bounds.',
        ],
      },
    ],
    references: [
      {
        citation: 'De Chazal, P., O’Dwyer, M., & Reilly, R. B. (2004). Automatic classification of heartbeats using ECG morphology and heartbeat interval features. IEEE Trans. Biomed. Eng.',
      },
      {
        citation: 'ECG Uncertainty & Dataset Shift reproducibility archive (v1.0.3).',
        doi: '10.6084/m9.figshare.35364391',
        url: 'https://doi.org/10.6084/m9.figshare.35364391',
      },
    ],
    relatedProjectSlugs: ['ecg-uncertainty-dataset-shift', 'eeg-adhd-classifier'],
  },
  {
    id: 'note-eeg-log-mel',
    slug: 'eeg-log-mel-spectrograms',
    index: '02',
    title: 'STFT and Log-Mel Spectrograms for EEG Classification',
    summary:
      'Design trade-offs when mapping multi-channel EEG time series into 2D time-frequency representations for convolutional networks.',
    category: 'Signal Processing',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Why move to time-frequency space',
        paragraphs: [
          'Neural oscillations vary simultaneously in time and frequency. Computing a Short-Time Fourier Transform (STFT) divides a continuous EEG signal into overlapping windowed frames so transient events and rhythmic bands remain localized in both dimensions.',
          'Compressing the resulting magnitude power spectrum through a Mel filterbank and taking a logarithm produces a Log-Mel spectrogram—a compact 2D image compatible with standard 2D Conv2D architectures.',
        ],
      },
      {
        heading: 'Important cautions for EEG vs. speech',
        paragraphs: [
          'Mel scales were originally designed for human auditory pitch perception, where frequency resolution is finer at low frequencies. While low-frequency emphasis aligns reasonably with classic EEG bands (delta, theta, alpha, beta), researchers should treat filterbank boundaries as tunable hyperparameters rather than biologically fixed constants.',
        ],
        bullets: [
          'Window length trades off frequency resolution against temporal localization.',
          'Normalization must be fit strictly on the training split to avoid distribution leakage.',
          'Evaluate with subject-independent cross-validation whenever claims concern clinical screening rather than within-recording pattern recognition.',
        ],
      },
    ],
    references: [
      {
        citation: 'IEEE DataPort — EEG Data for ADHD and Control Children.',
        url: 'https://ieee-dataport.org/open-access/eeg-data-adhd-control-children',
      },
    ],
    relatedProjectSlugs: ['eeg-adhd-classifier'],
  },
  {
    id: 'note-convlstm-leakage',
    slug: 'convlstm-groundwater-leakage',
    index: '03',
    title: 'Temporal Hygiene in Satellite Gravimetry Forecasting',
    summary:
      'Why count-based indexing misdates GRACE mascon gaps and why persistence belongs beside every spatiotemporal neural network.',
    category: 'Remote Sensing',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'GRACE records are not evenly spaced',
        paragraphs: [
          'GRACE and GRACE Follow-On monthly terrestrial water storage fields contain missing months and variable observation windows across the 2002–2024 record. Treating rows as a contiguous integer sequence silently misaligns climate predictors against target storage fields.',
          'Always parse each field’s true observation interval before joining reanalysis datasets such as TerraClimate. In the Tamil Nadu GroundSense audit, count-based indexing would have misdated 81 of 238 fields.',
        ],
      },
      {
        heading: 'Persistence as a mandatory baseline',
        paragraphs: [
          'Subsurface water storage exhibits strong month-to-month autocorrelation. A complex model can beat historical climatology simply by capturing mean wet-period bias while still trailing a trivial lag-1 persistence rule. Reporting anomaly correlation and bias decomposition alongside RMSE exposes whether climate inputs genuinely add predictive skill.',
        ],
      },
    ],
    references: [
      {
        citation: 'Rohit P., Amirthalakshmi T. M., & Rahul S. G. (2026). Climate-to-Storage: Leakage-Controlled ConvLSTM Forecasting of GRACE-Derived Terrestrial Water Storage over Tamil Nadu, India. Research Square.',
        doi: '10.21203/rs.3.rs-11340997/v1',
        url: 'https://doi.org/10.21203/rs.3.rs-11340997/v1',
      },
    ],
    relatedProjectSlugs: ['groundsense'],
  },
  {
    id: 'note-ml-eval-metrics',
    slug: 'ml-evaluation-shift-metrics',
    index: '04',
    title: 'Selective Classification, Abstention, and Macro F1',
    summary:
      'How to score models that are allowed to abstain on ambiguous inputs without artificially inflating accuracy.',
    category: 'Machine Learning',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Why accuracy alone fails under abstention',
        paragraphs: [
          'In high-stakes workflows—whether flagging uncertain ECG beats or routing ambiguous expense receipts for human review—a model should abstain when confidence is low. If abstained examples are simply discarded before computing accuracy, a brittle model can claim 100% accuracy while refusing most inputs.',
        ],
      },
      {
        heading: 'Report coverage and abstention separately',
        paragraphs: [
          'A balanced evaluation pairs at least three complementary quantities:',
        ],
        bullets: [
          'Coverage on known classes: the fraction of unambiguous items the model chooses to answer.',
          'Answered accuracy / Macro F1: treat abstentions on known classes as missed predictions for recall so coverage drops penalize Macro F1 directly.',
          'Ambiguity abstention rate: measure the fraction of genuinely ambiguous or out-of-scope inputs correctly deferred.',
        ],
      },
    ],
    references: [
      {
        citation: 'Team 63 ValueHealth model card documentation (docs/model-card.md).',
        url: 'https://github.com/Varun-2311/Team-63_ValueHealth',
      },
    ],
    relatedProjectSlugs: ['valuehealth-expense-checker', 'ecg-uncertainty-dataset-shift'],
  },
  {
    id: 'note-memristor-sim',
    slug: 'memristor-circuit-simulation',
    index: '05',
    title: 'Circuit-Level Memristor Modeling in LTspice',
    summary:
      'Practical considerations when simulating resistive-switching neuromorphic elements before committing to hardware prototypes.',
    category: 'Hardware & RF',
    readingTime: '3 min read',
    sections: [
      {
        heading: 'Convergence and window functions',
        paragraphs: [
          'Nonlinear memristor subcircuits introduce stiff state-variable dynamics near resistance boundaries. Choosing a well-behaved window function and bounding transient time steps in LTspice prevents numerical overshoot and unphysical conductance values.',
        ],
      },
      {
        heading: 'Separating simulation from validation',
        paragraphs: [
          'SPICE simulations establish circuit-topology feasibility under idealized component models. For biomedical applications such as functional electrical stimulation (FES), simulation findings must be clearly distinguished from benchtop hardware tests and clinical safety validation.',
        ],
      },
    ],
    references: [],
    relatedProjectSlugs: ['memristor-neuromorphic-fes'],
  },
  {
    id: 'note-sdr-spectrum',
    slug: 'sdr-spectrum-observation',
    index: '06',
    title: 'Passive RF Spectrum Visualization with GNU Radio & PlutoSDR',
    summary:
      'Notes on configuring sample rate, RF gain, and FFT averaging for lawful, educational spectrum observation in the 900 MHz band.',
    category: 'Hardware & RF',
    readingTime: '3 min read',
    sections: [
      {
        heading: 'Frontend fundamentals',
        paragraphs: [
          'When observing spectrum occupancy with a software-defined radio such as ADALM-PLUTO, balancing instantaneous bandwidth against USB throughput and avoiding front-end clipping matter more than downstream DSP complexity. Manual gain staging prevents strong nearby carriers from raising the noise floor.',
        ],
      },
      {
        heading: 'Responsible scope',
        paragraphs: [
          'Academic SDR exercises should remain limited to passive power-spectral-density visualization, authorized lab transmissions, and educational DSP blocks—excluding interception or decoding of private communications.',
        ],
      },
    ],
    references: [],
    relatedProjectSlugs: ['gsm-900-spectrum-analysis'],
  },
  {
    id: 'note-esp32-tracking',
    slug: 'esp32-dual-axis-tracking',
    index: '07',
    title: 'Control Stability in Dual-Axis Solar Tracking',
    summary:
      'Avoiding servo hunting under diffuse cloud cover using deadband hysteresis and filtered irradiance readings on ESP32/Arduino.',
    category: 'Embedded Systems',
    readingTime: '3 min read',
    sections: [
      {
        heading: 'Sensor noise and actuator hunting',
        paragraphs: [
          'Opposing photoresistors exhibit small drift and rapid fluctuations under passing clouds. Driving dual-axis actuators directly from raw differential ADC readings wastes energy through continuous micro-oscillations.',
          'Adding a moving-average filter, an angular deadband threshold, and explicit end-stop limits stabilizes tracking while lowering standby power draw.',
        ],
      },
    ],
    references: [],
    relatedProjectSlugs: ['dual-axis-solar-tracker'],
  },
];
