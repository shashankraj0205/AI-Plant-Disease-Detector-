import test from 'node:test';
import assert from 'node:assert/strict';
import { DISEASE_DATABASE } from '../data/diseases';
import {
  normalizeClassName,
  computeDashboardMetrics,
  computeDistribution,
  filterDiseaseLibrary,
  evaluateComparison,
  parseTimelineSteps,
  ScanRecord,
} from './diagnostics';

const mockHistory: ScanRecord[] = [
  {
    id: '1',
    imageUrl: '/sample1.jpg',
    fileName: 'a.jpg',
    className: 'Tomato___Early_blight',
    confidence: 0.96,
    timestamp: '2026-12-01T10:00:00.000Z',
    feedback: 'Correct',
  },
  {
    id: '2',
    imageUrl: '/sample2.jpg',
    fileName: 'b.jpg',
    className: 'Tomato___healthy',
    confidence: 0.98,
    timestamp: '2026-12-08T10:00:00.000Z',
    feedback: null,
  },
  {
    id: '3',
    imageUrl: '/sample3.jpg',
    fileName: 'c.jpg',
    className: 'Tomato___Early_blight',
    confidence: 0.91,
    timestamp: '2026-12-10T10:00:00.000Z',
    feedback: null,
  },
];

test('normalizeClassName resolves aliases and spaces', () => {
  assert.equal(normalizeClassName('Strawberry Leaf spot'), 'Strawberry___Leaf_scorch');
  assert.equal(normalizeClassName('Apple___Apple_scab'), 'Apple___Apple_scab');
  assert.equal(normalizeClassName('Tomato   Early blight'), 'Tomato___Early_blight');
});

test('disease database contains all 38 PlantVillage classes', () => {
  assert.equal(Object.keys(DISEASE_DATABASE).length, 38);
});

test('computeDashboardMetrics calculates counts and average confidence', () => {
  const metrics = computeDashboardMetrics(mockHistory);
  assert.equal(metrics.totalScans, 3);
  assert.equal(metrics.healthyCount, 1);
  assert.equal(metrics.diseasedCount, 2);
  assert.equal(metrics.avgConfidence, 95);
  assert.equal(metrics.recoveryRate, 33);

  const empty = computeDashboardMetrics([]);
  assert.equal(empty.totalScans, 0);
  assert.equal(empty.avgConfidence, 0);
});

test('computeDistribution groups and sorts descending by frequency', () => {
  const dist = computeDistribution(mockHistory);
  assert.equal(dist.length, 2);
  assert.equal(dist[0].className, 'Tomato___Early_blight');
  assert.equal(dist[0].count, 2);
  assert.equal(dist[1].className, 'Tomato___healthy');
  assert.equal(dist[1].count, 1);
});

test('filterDiseaseLibrary filters by crop, status, and search query', () => {
  const profiles = Object.values(DISEASE_DATABASE);
  const tomatoDiseased = filterDiseaseLibrary(profiles, 'blight', 'Tomato', 'diseased');
  assert.ok(tomatoDiseased.length >= 2);
  assert.ok(tomatoDiseased.every((p) => p.crop === 'Tomato' && p.severity !== 'healthy'));

  const healthyOnly = filterDiseaseLibrary(profiles, '', 'all', 'healthy');
  assert.equal(healthyOnly.length, 12);
});

test('evaluateComparison enforces same-plant validation and computes recovery status', () => {
  const recovery = evaluateComparison(
    'Tomato___Early_blight',
    0.92,
    '2026-12-01T10:00:00.000Z',
    'Tomato___healthy',
    0.97,
    '2026-12-08T10:00:00.000Z'
  );
  assert.equal(recovery.samePlant, true);
  assert.equal(recovery.status, 'Recovering');
  assert.equal(recovery.daysElapsed, 7);
  assert.equal(recovery.confidenceDelta, 5);

  const mismatch = evaluateComparison(
    'Apple___Apple_scab',
    0.94,
    '2026-12-01T10:00:00.000Z',
    'Tomato___healthy',
    0.97,
    '2026-12-08T10:00:00.000Z'
  );
  assert.equal(mismatch.samePlant, false);

  const intensified = evaluateComparison(
    'Tomato___healthy',
    0.96,
    '2026-12-01T10:00:00.000Z',
    'Tomato___Late_blight',
    0.91,
    '2026-12-04T10:00:00.000Z'
  );
  assert.equal(intensified.status, 'Intensified');
  assert.equal(intensified.daysElapsed, 3);
});

test('parseTimelineSteps splits non-empty lines cleanly', () => {
  const steps = parseTimelineSteps('Days 1–5: Prune.\n\nWeeks 2–3: Spray.');
  assert.deepEqual(steps, ['Days 1–5: Prune.', 'Weeks 2–3: Spray.']);
});
