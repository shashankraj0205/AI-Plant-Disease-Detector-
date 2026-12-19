import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_URL, SAMPLE_SPECIMENS, SampleSpecimen } from '../data/samples';
import { ALL_CROPS, DISEASE_DATABASE } from '../data/diseases';
import { SpecimenImage } from './SpecimenImage';

interface OverviewPageProps {
  onStartScan: () => void;
  onBrowseLibrary: () => void;
  onOpenCompare: () => void;
  onSelectSample: (specimen: SampleSpecimen) => void;
}

export function OverviewPage({
  onStartScan,
  onBrowseLibrary,
  onOpenCompare,
  onSelectSample,
}: OverviewPageProps) {
  const totalClasses = Object.keys(DISEASE_DATABASE).length;
  const totalCrops = ALL_CROPS.length;
  const diseasedCount = Object.values(DISEASE_DATABASE).filter(
    (d) => d.severity !== 'healthy'
  ).length;

  return (
    <div className="bg-slate-50">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-forest-700 mb-3">
              Botanical Pathology &amp; Crop Diagnostics
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] [text-wrap:balance]">
              Accurate plant disease detection from leaf images.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Upload crop foliage to screen against 38 recognized botanical conditions across
              14 major food crops. Receive structured symptom profiles, targeted treatment
              protocols, and recovery comparisons between field visits.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartScan}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-forest-900 rounded-md hover:bg-forest-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
              >
                Open Diagnostic Dashboard
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onBrowseLibrary}
                className="text-sm font-medium text-slate-700 hover:text-forest-900 underline underline-offset-4 decoration-slate-300 hover:decoration-forest-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Browse 38 Pathology Profiles
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white min-h-[280px] sm:min-h-[340px]">
              <SpecimenImage
                src={HERO_IMAGE_URL}
                alt="Fresh green tomato and apple leaves arranged on a light laboratory surface"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 bg-white">
          <div className="p-6 border-b border-r border-slate-200 lg:border-b-0">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {totalClasses}
            </div>
            <div className="mt-1 text-sm text-slate-600">Pathology &amp; healthy classes</div>
          </div>
          <div className="p-6 border-b border-slate-200 lg:border-b-0 lg:border-r">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {totalCrops}
            </div>
            <div className="mt-1 text-sm text-slate-600">Supported crop species</div>
          </div>
          <div className="p-6 border-r border-slate-200">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {diseasedCount}
            </div>
            <div className="mt-1 text-sm text-slate-600">Documented treatment timelines</div>
          </div>
          <div className="p-6">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              100%
            </div>
            <div className="mt-1 text-sm text-slate-600">Non-leaf input validation</div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Diagnostic workflow
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Designed for rapid field scouting from first symptom identification to post-treatment
            verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-t border-slate-300 pt-5">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              01. Screen Leaf Foliage
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Upload a clear close-up photo of an affected or healthy leaf. Non-botanical photos
              are automatically rejected before classification to keep scan histories clean.
            </p>
          </div>
          <div className="border-t border-slate-300 pt-5">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              02. Review Pathology Profile
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Inspect calibrated confidence scores alongside structured symptoms, causal agents,
              treatment protocols, and stage-by-stage recovery timelines.
            </p>
          </div>
          <div className="border-t border-slate-300 pt-5">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              03. Track Recovery Progress
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Compare follow-up scans against prior records of the same crop species to evaluate
              whether symptoms are recovering, persisting, or intensifying.
            </p>
            <button
              type="button"
              onClick={onOpenCompare}
              className="mt-3 text-sm font-medium text-forest-800 hover:text-forest-950 underline underline-offset-4 cursor-pointer"
            >
              Open comparison engine
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Reference specimens
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Select a laboratory specimen below to run a live analysis inside the diagnostic
                dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartScan}
              className="text-sm font-medium text-forest-800 hover:text-forest-950 underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              Upload your own photo
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_SPECIMENS.map((specimen) => (
              <button
                key={specimen.id}
                type="button"
                onClick={() => onSelectSample(specimen)}
                className="group text-left bg-slate-50 border border-slate-200 rounded-lg overflow-hidden hover:border-forest-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <SpecimenImage
                    src={specimen.imageUrl}
                    alt={specimen.label}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="text-xs text-slate-500">
                    {specimen.crop}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    Specimen
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-forest-900">
                    {specimen.label}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed flex-1">
                    {specimen.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
