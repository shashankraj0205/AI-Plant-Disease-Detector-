import { CLASS_NAMES, DISEASE_DATABASE, DiseaseProfile, SeverityLevel } from '../data/diseases';

export type ScanFeedback = 'Correct' | 'Incorrect' | null;

export interface ScanRecord {
  id: string;
  imageUrl: string;
  fileName: string;
  className: string;
  confidence: number;
  timestamp: string;
  feedback: ScanFeedback;
  observations?: string;
}

export interface DistributionEntry {
  className: string;
  label: string;
  crop: string;
  condition: string;
  count: number;
  severity: SeverityLevel;
}

export interface DashboardMetrics {
  totalScans: number;
  healthyCount: number;
  diseasedCount: number;
  avgConfidence: number;
  recoveryRate: number;
}

export interface ComparisonSummary {
  samePlant: boolean;
  oldPlant: string;
  newPlant: string;
  status: 'Recovering' | 'Persistent' | 'Intensified' | 'Maintained Healthy';
  daysElapsed: number;
  confidenceDelta: number;
}

export function normalizeClassName(rawName: string): string {
  const trimmed = rawName.trim().replace(/\s+/g, '_');
  if (DISEASE_DATABASE[trimmed]) {
    return trimmed;
  }

  const exactSpaceMatch = CLASS_NAMES.find(
    (name) => name.toLowerCase() === rawName.trim().toLowerCase()
  );
  if (exactSpaceMatch) {
    return exactSpaceMatch;
  }

  if (
    trimmed.toLowerCase().includes('strawberry') &&
    (trimmed.toLowerCase().includes('spot') || trimmed.toLowerCase().includes('scorch'))
  ) {
    return 'Strawberry___Leaf_scorch';
  }

  const looseMatch = CLASS_NAMES.find(
    (name) => name.replace(/[_\s(),]/g, '').toLowerCase() === trimmed.replace(/[_\s(),]/g, '').toLowerCase()
  );
  if (looseMatch) {
    return looseMatch;
  }

  return rawName.trim();
}

export function getDiseaseProfile(rawName: string): DiseaseProfile {
  const normalized = normalizeClassName(rawName);
  if (DISEASE_DATABASE[normalized]) {
    return DISEASE_DATABASE[normalized];
  }

  const parts = normalized.split('___');
  const crop = (parts[0] || 'Unknown').replace(/_/g, ' ').replace(/,/g, '');
  const condition = (parts[1] || normalized).replace(/_/g, ' ');
  const isHealthy = condition.toLowerCase().includes('healthy');

  return {
    className: normalized,
    crop,
    condition,
    severity: isHealthy ? 'healthy' : 'moderate',
    pathogenType: isHealthy ? 'None' : 'Fungal',
    symptoms: 'Detailed symptom records for this botanical specimen are being expanded.',
    cause: 'Verify local field conditions and consult an agricultural specialist if symptoms spread.',
    treatment: isHealthy
      ? 'No treatment needed. Maintain routine scouting.'
      : 'Isolate affected foliage and seek confirmation from a local extension office.',
    timeline: 'Monitor foliage weekly for lesion expansion or recovery on new growth.',
    prevention: 'Practice crop rotation, clean pruning hygiene, and base-level irrigation.',
  };
}

export function extractPlantKey(className: string): string {
  const normalized = normalizeClassName(className);
  return (normalized.split('___')[0] || normalized).trim().toLowerCase();
}

export function formatClassLabel(className: string): string {
  const profile = getDiseaseProfile(className);
  return profile.severity === 'healthy'
    ? `${profile.crop} — Healthy`
    : `${profile.crop} — ${profile.condition}`;
}

export function computeDashboardMetrics(history: ScanRecord[]): DashboardMetrics {
  const totalScans = history.length;
  if (totalScans === 0) {
    return {
      totalScans: 0,
      healthyCount: 0,
      diseasedCount: 0,
      avgConfidence: 0,
      recoveryRate: 0,
    };
  }

  let healthyCount = 0;
  let confidenceSum = 0;

  for (const record of history) {
    const profile = getDiseaseProfile(record.className);
    if (profile.severity === 'healthy') {
      healthyCount += 1;
    }
    confidenceSum += Number.isFinite(record.confidence) ? record.confidence : 0;
  }

  const diseasedCount = totalScans - healthyCount;
  const avgConfidence = Math.round((confidenceSum / totalScans) * 1000) / 10;
  const recoveryRate = Math.round((healthyCount / totalScans) * 100);

  return {
    totalScans,
    healthyCount,
    diseasedCount,
    avgConfidence,
    recoveryRate,
  };
}

export function computeDistribution(history: ScanRecord[]): DistributionEntry[] {
  const counts = new Map<string, number>();

  for (const record of history) {
    const key = normalizeClassName(record.className);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([className, count]) => {
      const profile = getDiseaseProfile(className);
      return {
        className,
        label: formatClassLabel(className),
        crop: profile.crop,
        condition: profile.condition,
        count,
        severity: profile.severity,
      };
    })
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function filterDiseaseLibrary(
  profiles: DiseaseProfile[],
  query: string,
  cropFilter: string,
  statusFilter: 'all' | 'healthy' | 'diseased'
): DiseaseProfile[] {
  const q = query.trim().toLowerCase();

  return profiles.filter((profile) => {
    if (cropFilter !== 'all' && profile.crop !== cropFilter) {
      return false;
    }
    if (statusFilter === 'healthy' && profile.severity !== 'healthy') {
      return false;
    }
    if (statusFilter === 'diseased' && profile.severity === 'healthy') {
      return false;
    }
    if (!q) {
      return true;
    }
    return (
      profile.crop.toLowerCase().includes(q) ||
      profile.condition.toLowerCase().includes(q) ||
      profile.pathogenType.toLowerCase().includes(q) ||
      profile.symptoms.toLowerCase().includes(q)
    );
  });
}

export function evaluateComparison(
  previousClass: string,
  previousConfidence: number,
  previousTimestamp: string,
  currentClass: string,
  currentConfidence: number,
  currentTimestamp: string
): ComparisonSummary {
  const prevProfile = getDiseaseProfile(previousClass);
  const currProfile = getDiseaseProfile(currentClass);
  const oldPlant = extractPlantKey(previousClass);
  const newPlant = extractPlantKey(currentClass);
  const samePlant = oldPlant === newPlant;

  const prevMs = new Date(previousTimestamp).getTime();
  const currMs = new Date(currentTimestamp).getTime();
  const daysElapsed =
    Number.isFinite(prevMs) && Number.isFinite(currMs)
      ? Math.max(0, Math.round(Math.abs(currMs - prevMs) / (1000 * 60 * 60 * 24)))
      : 0;

  let status: ComparisonSummary['status'] = 'Persistent';
  const prevHealthy = prevProfile.severity === 'healthy';
  const currHealthy = currProfile.severity === 'healthy';

  if (prevHealthy && currHealthy) {
    status = 'Maintained Healthy';
  } else if (!prevHealthy && currHealthy) {
    status = 'Recovering';
  } else if (prevHealthy && !currHealthy) {
    status = 'Intensified';
  } else if (prevProfile.className === currProfile.className) {
    status = 'Persistent';
  } else if (prevProfile.severity === 'high' && currProfile.severity === 'moderate') {
    status = 'Recovering';
  } else {
    status = 'Intensified';
  }

  return {
    samePlant,
    oldPlant: prevProfile.crop,
    newPlant: currProfile.crop,
    status,
    daysElapsed,
    confidenceDelta: Math.round((currentConfidence - previousConfidence) * 1000) / 10,
  };
}

export function parseTimelineSteps(timeline: string): string[] {
  return timeline
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}
