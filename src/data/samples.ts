import { ScanRecord } from '../utils/diagnostics';

export interface SampleSpecimen {
  id: string;
  label: string;
  crop: string;
  description: string;
  imageUrl: string;
  expectedClass: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_botanical_leaf_1797617678995.jpg';

export const SAMPLE_SPECIMENS: SampleSpecimen[] = [
  {
    id: 'sample-apple-scab',
    label: 'Apple Leaf — Suspected Scab',
    crop: 'Apple',
    description: 'Velvety olive-brown fungal lesions across upper leaf lamina.',
    imageUrl: '/src/assets/images/sample_apple_scab_1797617681977.jpg',
    expectedClass: 'Apple___Apple_scab',
  },
  {
    id: 'sample-tomato-blight',
    label: 'Tomato Leaf — Early Blight',
    crop: 'Tomato',
    description: 'Dark concentric target-spot rings with chlorotic halos.',
    imageUrl: '/src/assets/images/sample_tomato_blight_1797617682759.jpg',
    expectedClass: 'Tomato___Early_blight',
  },
  {
    id: 'sample-tomato-healthy',
    label: 'Tomato Leaf — Healthy Control',
    crop: 'Tomato',
    description: 'Clean compound leaf blade with clear venation and zero lesions.',
    imageUrl: '/src/assets/images/sample_tomato_healthy_1797617682495.jpg',
    expectedClass: 'Tomato___healthy',
  },
  {
    id: 'sample-corn-rust',
    label: 'Corn Blade — Common Rust',
    crop: 'Corn (Maize)',
    description: 'Scattered cinnamon-brown pustules aligned along parallel veins.',
    imageUrl: '/src/assets/images/sample_corn_rust_1797617683008.jpg',
    expectedClass: 'Corn_(maize)___Common_rust_',
  },
];

export const INITIAL_SCAN_HISTORY: ScanRecord[] = [
  {
    id: 'seed-1',
    imageUrl: '/src/assets/images/sample_tomato_blight_1797617682759.jpg',
    fileName: 'north_plot_tomato_01.jpg',
    className: 'Tomato___Early_blight',
    confidence: 0.96,
    timestamp: '2026-12-08T09:15:00.000Z',
    feedback: 'Correct',
    observations:
      'Distinct concentric brown rings surrounded by mild yellow halos visible across three leaflets.',
  },
  {
    id: 'seed-2',
    imageUrl: '/src/assets/images/sample_apple_scab_1797617681977.jpg',
    fileName: 'orchard_block_b_apple.jpg',
    className: 'Apple___Apple_scab',
    confidence: 0.94,
    timestamp: '2026-12-11T14:30:00.000Z',
    feedback: 'Correct',
    observations:
      'Multiple circular olive-brown velvety fungal lesions clustered along the central midrib.',
  },
  {
    id: 'seed-3',
    imageUrl: '/src/assets/images/sample_corn_rust_1797617683008.jpg',
    fileName: 'east_field_maize_04.jpg',
    className: 'Corn_(maize)___Common_rust_',
    confidence: 0.93,
    timestamp: '2026-12-14T11:05:00.000Z',
    feedback: null,
    observations:
      'Elongated reddish-brown pustules distributed lengthwise across parallel maize venation.',
  },
];
