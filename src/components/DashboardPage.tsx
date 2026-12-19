import { ChangeEvent, DragEvent, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Loader2,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SAMPLE_SPECIMENS, SampleSpecimen } from '../data/samples';
import {
  computeDashboardMetrics,
  computeDistribution,
  getDiseaseProfile,
  ScanFeedback,
  ScanRecord,
} from '../utils/diagnostics';
import { SpecimenImage } from './SpecimenImage';

interface DashboardPageProps {
  history: ScanRecord[];
  selectedSample: SampleSpecimen | null;
  onClearSelectedSample: () => void;
  onScanComplete: (record: ScanRecord) => void;
  onViewReport: (className: string, scanRecord?: ScanRecord) => void;
  onStartCompare: (scanId: string) => void;
  onFeedback: (scanId: string, feedback: ScanFeedback) => void;
  onDeleteScan: (scanId: string) => void;
  onClearHistory: () => void;
}

export function DashboardPage({
  history,
  selectedSample,
  onClearSelectedSample,
  onScanComplete,
  onViewReport,
  onStartCompare,
  onFeedback,
  onDeleteScan,
  onClearHistory,
}: DashboardPageProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(selectedSample?.imageUrl ?? null);
  const [fileName, setFileName] = useState<string>(
    selectedSample ? `${selectedSample.id}.jpg` : ''
  );
  const [activeSamplePath, setActiveSamplePath] = useState<string | null>(
    selectedSample?.imageUrl ?? null
  );
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'healthy' | 'diseased'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const metrics = useMemo(() => computeDashboardMetrics(history), [history]);
  const distribution = useMemo(() => computeDistribution(history), [history]);
  const maxDistCount = distribution[0]?.count ?? 1;

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history.filter((item) => {
      const profile = getDiseaseProfile(item.className);
      if (statusFilter === 'healthy' && profile.severity !== 'healthy') return false;
      if (statusFilter === 'diseased' && profile.severity === 'healthy') return false;
      if (!q) return true;
      return (
        profile.crop.toLowerCase().includes(q) ||
        profile.condition.toLowerCase().includes(q) ||
        item.fileName.toLowerCase().includes(q)
      );
    });
  }, [history, searchQuery, statusFilter]);

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPEG, PNG, or WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be under 10 MB.');
      return;
    }
    setError(null);
    onClearSelectedSample();
    setActiveSamplePath(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      setPreviewUrl(result);
      setImageBase64(result);
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelected(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelected(file);
    }
  };

  const handlePickSample = (specimen: SampleSpecimen) => {
    setError(null);
    onClearSelectedSample();
    setImageBase64(null);
    setActiveSamplePath(specimen.imageUrl);
    setPreviewUrl(specimen.imageUrl);
    setFileName(`${specimen.id}.jpg`);
  };

  const handleResetSelection = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setActiveSamplePath(null);
    setFileName('');
    setError(null);
    onClearSelectedSample();
  };

  const handleAnalyze = async () => {
    if (!previewUrl || analyzing) {
      setError('Select or upload a leaf image before running diagnostics.');
      return;
    }

    setAnalyzing(true);
    setError(null);

    try {
      const body = activeSamplePath
        ? { samplePath: activeSamplePath }
        : { imageBase64 };

      const response = await fetch('/api/predict', {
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
        throw new Error(data.error || 'Please upload a plant leaf image only.');
      }

      const newRecord: ScanRecord = {
        id: `scan-${Date.now()}`,
        imageUrl: previewUrl,
        fileName: fileName || 'leaf_specimen.jpg',
        className: data.className,
        confidence: typeof data.confidence === 'number' ? data.confidence : 0.9,
        timestamp: new Date().toISOString(),
        feedback: null,
        observations: data.observations,
      };

      onScanComplete(newRecord);
      onViewReport(newRecord.className, newRecord);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to analyze leaf image.';
      setError(msg);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Diagnostic Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Upload leaf imagery for pathology classification, monitor scan distribution, and review
            historical field checks.
          </p>
        </div>
        <div className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap shrink-0">
          {metrics.totalScans} recorded scans · {metrics.recoveryRate}% healthy ratio
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg bg-white overflow-hidden">
        <div className="p-5 border-b border-r border-slate-200 lg:border-b-0">
          <div className="text-xs font-medium text-slate-500">Total Scans</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {metrics.totalScans}
          </div>
        </div>
        <div className="p-5 border-b border-slate-200 lg:border-b-0 lg:border-r">
          <div className="text-xs font-medium text-slate-500">Healthy Specimens</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-forest-800 tabular-nums">
            {metrics.healthyCount}
          </div>
        </div>
        <div className="p-5 border-r border-slate-200">
          <div className="text-xs font-medium text-slate-500">Pathologies Flagged</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-amber-700 tabular-nums">
            {metrics.diseasedCount}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">Mean Confidence</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {metrics.totalScans > 0 ? `${metrics.avgConfidence.toFixed(1)}%` : '—'}
          </div>
        </div>
      </div>

      {/* Main Split: Scanner + Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section
          aria-labelledby="scanner-heading"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 id="scanner-heading" className="font-display text-lg font-semibold text-slate-900">
                Leaf Specimen Scanner
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Accepts JPEG, PNG, or WebP up to 10 MB. Non-leaf images are automatically flagged.
              </p>
            </div>
            {previewUrl && (
              <button
                type="button"
                onClick={handleResetSelection}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleInputChange}
            className="hidden"
            aria-label="Upload leaf image file"
          />

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border border-dashed rounded-lg transition-colors overflow-hidden ${
              dragging
                ? 'border-forest-700 bg-forest-50'
                : 'border-slate-300 bg-slate-50'
            }`}
          >
            {previewUrl ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 items-center">
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-white">
                  <SpecimenImage
                    src={previewUrl}
                    alt={fileName || 'Selected leaf specimen'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-slate-500">Selected image</div>
                    <div className="text-sm font-medium text-slate-900 truncate mt-0.5">
                      {fileName}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => void handleAnalyze()}
                      disabled={analyzing}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-forest-900 rounded-md hover:bg-forest-800 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {analyzing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          Analyzing Specimen...
                        </>
                      ) : (
                        <>
                          Analyze Leaf Specimen
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={analyzing}
                      className="w-full px-4 py-2 text-xs font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Choose a different image
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <Upload className="w-7 h-7 text-slate-400 mx-auto" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-medium text-slate-800">
                  Drag and drop a leaf photo here
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Capture in bright, even daylight with the leaf filling most of the frame.
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 px-4 py-2 text-sm font-medium text-forest-900 bg-white border border-slate-300 rounded-md hover:border-forest-700 transition-colors cursor-pointer"
                >
                  Browse Files
                </button>
              </div>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 p-3.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-slate-200">
            <div className="text-xs font-medium text-slate-600 mb-3">
              Or load a reference specimen
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SAMPLE_SPECIMENS.map((specimen) => {
                const isSelected = activeSamplePath === specimen.imageUrl;
                return (
                  <button
                    key={specimen.id}
                    type="button"
                    onClick={() => handlePickSample(specimen)}
                    className={`text-left rounded-md overflow-hidden border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-forest-700 ring-1 ring-forest-700 bg-forest-50/40'
                        : 'border-slate-200 hover:border-slate-400 bg-white'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-slate-100">
                      <SpecimenImage
                        src={specimen.imageUrl}
                        alt={specimen.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-2 py-1.5 text-[11px] font-medium text-slate-700 truncate">
                      {specimen.crop}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="distribution-heading"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 flex flex-col"
        >
          <h2
            id="distribution-heading"
            className="font-display text-lg font-semibold text-slate-900"
          >
            Diagnosis Distribution
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-5">
            Frequency of detected crop conditions across your current scan history.
          </p>

          {distribution.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center border border-dashed border-slate-200 rounded-md bg-slate-50">
              <p className="text-sm text-slate-600">No diagnostic distribution yet.</p>
              <p className="text-xs text-slate-500 mt-1">
                Analyze a leaf specimen to populate frequency counts.
              </p>
            </div>
          ) : (
            <div className="space-y-4 flex-1">
              {distribution.map((entry) => {
                const widthPct = Math.max(8, Math.round((entry.count / maxDistCount) * 100));
                const barColor =
                  entry.severity === 'healthy'
                    ? 'bg-forest-700'
                    : entry.severity === 'high'
                    ? 'bg-red-600'
                    : 'bg-amber-600';
                const statusWord =
                  entry.severity === 'healthy'
                    ? 'Healthy'
                    : entry.severity === 'high'
                    ? 'High severity'
                    : 'Moderate';

                return (
                  <button
                    key={entry.className}
                    type="button"
                    onClick={() => onViewReport(entry.className)}
                    className="w-full text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-medium text-slate-800 group-hover:text-forest-900 truncate">
                        {entry.crop} — {entry.condition}
                      </span>
                      <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                        {entry.count}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className={`h-full ${barColor} transition-all duration-300`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">{statusWord}</div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Select any bar to open its treatment profile</span>
            <span className="font-mono tabular-nums">{distribution.length} classes</span>
          </div>
        </section>
      </div>

      {/* Scan History Table */}
      <section
        aria-labelledby="history-heading"
        className="bg-white border border-slate-200 rounded-lg overflow-hidden"
      >
        <div className="p-5 sm:px-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 id="history-heading" className="font-display text-lg font-semibold text-slate-900">
              Scan History
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Validate model accuracy with feedback or open any record for side-by-side recovery
              comparison.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="history-search" className="sr-only">
                Search scan history
              </label>
              <input
                id="history-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter crop or disease..."
                className="pl-9 pr-3 py-1.5 text-sm border border-slate-300 rounded-md w-52 focus:outline-none focus:ring-2 focus:ring-forest-700 focus:border-forest-700"
              />
            </div>

            <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-md border border-slate-200">
              {(['all', 'healthy', 'diseased'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    statusFilter === status
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {history.length > 0 &&
              (confirmClear ? (
                <div className="inline-flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      onClearHistory();
                      setConfirmClear(false);
                    }}
                    className="px-2.5 py-1.5 font-medium text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer whitespace-nowrap"
                  >
                    Confirm Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2.5 py-1.5 font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="text-xs font-medium text-slate-600 hover:text-red-700 px-2 py-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Clear History
                </button>
              ))}
          </div>
        </div>

        {filteredHistory.length === 0 ? (
          <div className="py-12 px-6 text-center">
            <p className="text-sm text-slate-700 font-medium">
              {history.length === 0
                ? 'No leaf scans recorded yet.'
                : 'No scans match the active search or filter.'}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {history.length === 0
                ? 'Upload a photo or select a sample specimen above to run your first check.'
                : 'Adjust your filter criteria to see more records.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="py-3 px-6">Specimen</th>
                  <th className="py-3 px-4">Diagnosis</th>
                  <th className="py-3 px-4 text-right">Confidence</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Accuracy Check</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredHistory.map((item) => {
                  const profile = getDiseaseProfile(item.className);
                  const dateLabel = new Date(item.timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-9 rounded overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                            <SpecimenImage
                              src={item.imageUrl}
                              alt={profile.condition}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-slate-900 truncate max-w-[180px]">
                              {profile.crop}
                            </div>
                            <div className="text-xs text-slate-500 truncate max-w-[180px]">
                              {item.fileName}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => onViewReport(item.className, item)}
                          className="text-left hover:underline underline-offset-2 font-medium text-slate-900 cursor-pointer"
                        >
                          {profile.condition}
                        </button>
                        <div className="text-xs text-slate-500">
                          {profile.severity === 'healthy'
                            ? 'Healthy foliage'
                            : `${profile.pathogenType} · ${
                                profile.severity === 'high' ? 'High severity' : 'Moderate'
                              }`}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-slate-800 tabular-nums whitespace-nowrap">
                        {(item.confidence * 100).toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {dateLabel}
                      </td>
                      <td className="py-3 px-4">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onFeedback(
                                item.id,
                                item.feedback === 'Correct' ? null : 'Correct'
                              )
                            }
                            aria-label={`Mark '${profile.condition}' scan as correct`}
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap ${
                              item.feedback === 'Correct'
                                ? 'bg-forest-50 border-forest-700 text-forest-900 font-medium'
                                : 'border-slate-200 text-slate-600 hover:border-slate-400'
                            }`}
                          >
                            {item.feedback === 'Correct' && (
                              <Check className="w-3 h-3" aria-hidden="true" />
                            )}
                            Correct
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onFeedback(
                                item.id,
                                item.feedback === 'Incorrect' ? null : 'Incorrect'
                              )
                            }
                            aria-label={`Mark '${profile.condition}' scan as incorrect`}
                            className={`px-2 py-1 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap ${
                              item.feedback === 'Incorrect'
                                ? 'bg-red-50 border-red-600 text-red-800 font-medium'
                                : 'border-slate-200 text-slate-600 hover:border-slate-400'
                            }`}
                          >
                            Incorrect
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-6 text-right">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onViewReport(item.className, item)}
                            className="text-xs font-medium text-forest-800 hover:text-forest-950 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                          >
                            Report
                          </button>
                          <button
                            type="button"
                            onClick={() => onStartCompare(item.id)}
                            className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
                          >
                            Compare
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteScan(item.id)}
                            aria-label={`Delete '${item.fileName}' scan`}
                            className="p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
