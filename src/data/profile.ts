import type { Profile } from '../types/portfolio';

export const profile: Profile = {
  name: 'Rohit Palanisamy',
  headlineLines: ['Machine learning,', 'signals & systems.'],
  role: 'Undergraduate Researcher',
  institution: 'Amrita Vishwa Vidyapeetham',
  campus: 'Chennai Campus',
  location: 'Chennai, India',
  cgpa: '8.15',
  cgpaScale: '10',
  expectedGraduation: 2027,
  email: 'rohitpalanisamy608@gmail.com',
  githubUrl: 'https://github.com/Rohit-24-web',
  intro:
    'I study machine learning, biomedical signal processing, and embedded systems at Amrita Vishwa Vidyapeetham, Chennai. My research focuses on evaluation rigor, dataset shift, and physically grounded modeling.',
  bio: [
    'My work sits between statistical machine learning and real-world signals: electrocardiograms, EEG spectrograms, dysarthric speech, satellite gravimetry, and low-power sensor systems.',
    'Rather than optimizing headline scores on convenience splits, I focus on failure modes—scaffold leakage in molecular prediction, confounders in out-of-distribution ECG detection, and temporal leakage in climate-to-storage forecasting.',
  ],
  researchInterests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Biomedical Signal Processing',
    'Healthcare AI',
    'Computer Vision',
    'Data Engineering',
    'Embedded Systems',
    'Neuromorphic Computing',
  ],
  // TODO: Place verified resume PDF in public/documents/ and set resumeUrl once ready.
  resumeUrl: undefined,
  resumeLabel: 'Download CV',
};
