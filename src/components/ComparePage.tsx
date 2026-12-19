import { ChangeEvent, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  TrendingDown,
  TrendingUp,
  Upload,
} from 'lucide-react';
import { SAMPLE_SPECIMENS, SampleSpecimen } from '../data/samples';
import {
  ComparisonSummary,
  evaluateComparison,
  getDiseaseProfile,
  ScanRecord,
} from '../utils/diagnostics';
import { SpecimenImage } from './SpecimenImage';

interface ComparePageProps {
  history: ScanRecord[];
  initialPreviousScanId?: string | null;
  onScanComplete: (record: ScanRecord) => void;
  onViewReport: (className: string, scanRecord?: ScanRecord) => void;
}

interface ComparisonResultState {
  previous: ScanRecord;
  current: ScanRecord;
  summary: ComparisonSummary;
}

export function ComparePage({
  history,
  initialPreviousScanId,
  onScanComplete,
  onViewReport,
}: ComparePageProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previousScanId, setPreviousScanId] = useState<string>(
    initialPreviousScanId || history[0]?.id || ''
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [activeSamplePath, setActiveSamplePath] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [comparison, setComparison] = useState<ComparisonResultState | null>(null);

  const selectedPrevious = history.find((item) => item.id === previousScanId) ?? null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPEG, PNG, or WebP).');
      return;
    }
    setError(null);
    setActiveSamplePath(null);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      setPreviewUrl(result);
      setImageBase64(result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePickSample = (specimen: SampleSpecimen) => {
    setError(null);
    setImageBase64(null);
    setActiveSamplePath(specimen.imageUrl);
    setPreviewUrl(specimen.imageUrl);
    setFileName(`${specimen.id}.jpg`);
  };

  const handleRunComparison = async () => {
    if (!selectedPrevious) {
      setError('Select a baseline scan from your history first.');
      return;
    }
    if (!previewUrl) {
      setError('Upload a follow-up leaf photo or select a sample specimen.');
      return;
    }

    setRunning(true);
    setError(null);

    try {
      const body = activeSamplePath
        ? {
            previousClassName: selectedPrevious.className,
            samplePath: activeSamplePath,
          }
        : {
            previousClassName: selectedPrevious.className,
            imageBase64,
          };

      const response = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = (await response.json()) as {
        className?: string;
        confidence?: number;
        observations?: string;
        error?: string;
      };

      if (!response.ok || !data.className) {
        throw new Error(data.error || 'Could not complete comparison.');
      }

      const currentScan: ScanRecord = {
        id: `scan-${Date.now()}`,
        imageUrl: previewUrl,
        fileName: fileName || 'followup_specimen.jpg',
        className: data.className,
        confidence: typeof data.confidence === 'number' ? data.confidence : 0.9,
        timestamp: new Date().toISOString(),
        feedback: null,
        observations: data.observations,
      };

      const summary = evaluateComparison(
        selectedPrevious.className,
        selectedPrevious.confidence,
        selectedPrevious.timestamp,
        currentScan.className,
        currentScan.confidence,
        currentScan.timestamp
      );

      onScanComplete(currentScan);
      setComparison({ previous: selectedPrevious, current: currentScan, summary });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to compare leaf images.';
      setError(msg);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Recovery Comparison
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">
          Track treatment progress by comparing a follow-up leaf specimen against a previous scan
          from the same crop species.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Baseline Scan */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            01. Baseline Scan
          </h2>

          {history.length === 0 ? (
            <p className="text-sm text-slate-600 py-6">
              No previous scans available yet. Run a scan in the Diagnostic Dashboard first.
            </p>
          ) : (
            <>
              <div>
                <label
                  htmlFor="previous-scan-select"
                  className="block text-xs font-medium text-slate-600 mb-1.5"
                >
                  Select prior record
                </label>
                <select
                  id="previous-scan-select"
                  value={previousScanId}
                  onChange={(e) => {
                    setPreviousScanId(e.target.value);
                    setError(null);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-700 focus:border-forest-700"
                >
                  {history.map((item) => {
                    const p = getDiseaseProfile(item.className);
                    const date = new Date(item.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    });
                    return (
                      <option key={item.id} value={item.id}>
                        {p.crop} — {p.condition} ({date}, {(item.confidence * 100).toFixed(0)}%)
                      </option>
                    );
                  })}
                </select>
              </div>

              {selectedPrevious && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 items-center">
                  <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                    <SpecimenImage
                      src={selectedPrevious.imageUrl}
                      alt="Baseline specimen"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-500">
                      {getDiseaseProfile(selectedPrevious.className).crop}
                    </div>
                    <div className="font-display text-base font-semibold text-slate-900">
                      {getDiseaseProfile(selectedPrevious.className).condition}
                    </div>
                    <div className="font-mono text-xs text-slate-600 tabular-nums">
                      Confidence: {(selectedPrevious.confidence * 100).toFixed(1)}%
                    </div>
                    <div className="text-xs text-slate-500">
                      Recorded{' '}
                      {new Date(selectedPrevious.timestamp).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Step 2: Follow-Up Specimen */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-900">
              02. Follow-Up Specimen
            </h2>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-medium text-forest-800 hover:text-forest-950 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Upload photo
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload follow-up leaf image"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="aspect-[4/3] rounded-md overflow-hidden border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center">
              {previewUrl ? (
                <SpecimenImage
                  src={previewUrl}
                  alt={fileName || 'Follow-up leaf specimen'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center px-4">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto" aria-hidden="true" />
                  <p className="mt-1.5 text-xs text-slate-500">
                    Upload or choose a sample below
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_SPECIMENS.map((sample) => {
                  const active = activeSamplePath === sample.imageUrl;
                  const shortCrop = sample.crop.replace(/\s*\(.*?\)/g, '');
                  const shortStatus = sample.expectedClass.includes('healthy')
                    ? 'Healthy'
                    : sample.expectedClass.includes('scab')
                    ? 'Scab'
                    : sample.expectedClass.includes('rust')
                    ? 'Rust'
                    : 'Blight';
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handlePickSample(sample)}
                      className={`text-left px-2.5 py-2 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'border-forest-700 bg-forest-50 text-forest-900 font-medium'
                          : 'border-slate-200 hover:border-slate-400 text-slate-700 bg-white'
                      }`}
                    >
                      {shortCrop} · {shortStatus}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => void handleRunComparison()}
                disabled={running || history.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-forest-900 rounded-md hover:bg-forest-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {running ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Comparing Specimens...
                  </>
                ) : (
                  <>
                    Run Comparison
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </section>
      </div>

      {/* Comparison Results */}
      {comparison && (
        <section
          aria-labelledby="comparison-result-heading"
          className="bg-white border border-slate-200 rounded-lg overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2
                id="comparison-result-heading"
                className="font-display text-xl font-bold text-slate-900"
              >
                Comparison Result: {comparison.summary.status}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                {comparison.summary.oldPlant} recovery assessment ·{' '}
                <span className="font-mono tabular-nums">{comparison.summary.daysElapsed} days</span>{' '}
                between scans
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-sm font-medium">
              {comparison.summary.status === 'Recovering' ||
              comparison.summary.status === 'Maintained Healthy' ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-forest-700" aria-hidden="true" />
                  <span className="text-forest-800">Positive trajectory</span>
                </>
              ) : comparison.summary.status === 'Intensified' ? (
                <>
                  <TrendingDown className="w-5 h-5 text-red-600" aria-hidden="true" />
                  <span className="text-red-700">Review treatment plan</span>
                </>
              ) : (
                <>
                  <TrendingUp className="w-5 h-5 text-amber-600" aria-hidden="true" />
                  <span className="text-amber-700">Condition unchanged</span>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {[
              { title: 'Baseline Scan', scan: comparison.previous },
              { title: 'Follow-Up Scan', scan: comparison.current },
            ].map(({ title, scan }) => {
              const profile = getDiseaseProfile(scan.className);
              return (
                <div key={title} className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-medium text-slate-500">{title}</div>
                    <div className="font-mono text-xs text-slate-600 tabular-nums">
                      {(scan.confidence * 100).toFixed(1)}% confidence
                    </div>
                  </div>
                  <div className="aspect-[16/10] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                    <SpecimenImage
                      src={scan.imageUrl}
                      alt={`${title}: ${profile.condition}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {profile.crop} — {profile.condition}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {profile.symptoms}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <div className="text-xs font-medium text-slate-500 mb-1">
                      Recommended protocol
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{profile.treatment}</p>
                    <button
                      type="button"
                      onClick={() => onViewReport(scan.className, scan)}
                      className="mt-3 text-xs font-medium text-forest-800 hover:text-forest-950 underline underline-offset-2 cursor-pointer"
                    >
                      Open full diagnostic profile
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
