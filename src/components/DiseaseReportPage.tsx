import { ArrowLeft, CheckCircle2, AlertTriangle, Printer, GitCompare } from 'lucide-react';
import { getDiseaseProfile, parseTimelineSteps, ScanRecord } from '../utils/diagnostics';
import { SpecimenImage } from './SpecimenImage';

interface DiseaseReportPageProps {
  className: string;
  scanRecord?: ScanRecord | null;
  onBack: () => void;
  onCompare?: (scanId: string) => void;
}

export function DiseaseReportPage({
  className,
  scanRecord,
  onBack,
  onCompare,
}: DiseaseReportPageProps) {
  const profile = getDiseaseProfile(className);
  const timelineSteps = parseTimelineSteps(profile.timeline);
  const isHealthy = profile.severity === 'healthy';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-forest-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </button>

        <div className="flex items-center gap-3">
          {scanRecord && onCompare && (
            <button
              type="button"
              onClick={() => onCompare(scanRecord.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:border-forest-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <GitCompare className="w-4 h-4" aria-hidden="true" />
              Compare Recovery
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-forest-900 rounded-md hover:bg-forest-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print Report
          </button>
        </div>
      </div>

      {/* Report Header */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div
          className={`grid grid-cols-1 ${
            scanRecord ? 'md:grid-cols-12' : ''
          } items-stretch`}
        >
          <div className={`${scanRecord ? 'md:col-span-7' : ''} p-6 sm:p-8 flex flex-col justify-center`}>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{profile.crop}</span>
              <span aria-hidden="true">·</span>
              <span>{isHealthy ? 'Healthy Specimen' : `${profile.pathogenType} Pathology`}</span>
              {scanRecord && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {new Date(scanRecord.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              {profile.crop} — {profile.condition}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
              <div className="inline-flex items-center gap-2 font-medium">
                {isHealthy ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-forest-700" aria-hidden="true" />
                    <span className="text-forest-800">Healthy — No treatment required</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle
                      className={`w-4 h-4 ${
                        profile.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={
                        profile.severity === 'high' ? 'text-red-800' : 'text-amber-800'
                      }
                    >
                      {profile.severity === 'high'
                        ? 'High severity — Prompt action advised'
                        : 'Moderate severity — Intervention advised'}
                    </span>
                  </>
                )}
              </div>

              {scanRecord && (
                <div className="font-mono text-xs text-slate-600 tabular-nums">
                  Confidence: {(scanRecord.confidence * 100).toFixed(1)}%
                </div>
              )}
            </div>

            {scanRecord?.observations && (
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="text-xs font-medium text-slate-500 mb-1">
                  Visual inspection summary
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{scanRecord.observations}</p>
              </div>
            )}
          </div>

          {scanRecord && (
            <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-slate-200 bg-slate-50 min-h-[240px]">
              <SpecimenImage
                src={scanRecord.imageUrl}
                alt={`${profile.crop} ${profile.condition} specimen`}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Diagnostic Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Observed Symptoms
          </h2>
          <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{profile.symptoms}</p>
        </section>

        <section className="bg-white border border-slate-200 rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Causal Agent &amp; Conditions
          </h2>
          <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{profile.cause}</p>
        </section>
      </div>

      <section className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-6">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Recommended Treatment Protocol
          </h2>
          <p className="mt-2 text-sm text-slate-700 leading-relaxed">{profile.treatment}</p>
        </div>

        <div className="pt-5 border-t border-slate-200">
          <h3 className="font-display text-base font-semibold text-slate-900 mb-3">
            Recovery &amp; Monitoring Timeline
          </h3>
          <ol className="space-y-3">
            {timelineSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
              >
                <span className="font-mono text-xs text-forest-800 bg-forest-50 border border-forest-100 rounded px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="pt-5 border-t border-slate-200">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Long-Term Prevention
          </h3>
          <p className="mt-2 text-sm text-slate-700 leading-relaxed">{profile.prevention}</p>
        </div>
      </section>

      <footer className="text-xs text-slate-500 pt-2">
        LeafLens AI Botanical Knowledge Base · Always verify chemical product labels and consult
        regional agricultural extension guidance before broad field application.
      </footer>
    </div>
  );
}
