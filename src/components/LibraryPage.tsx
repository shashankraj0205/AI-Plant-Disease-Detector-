import { useMemo, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { ALL_CROPS, DISEASE_DATABASE } from '../data/diseases';
import { filterDiseaseLibrary } from '../utils/diagnostics';

interface LibraryPageProps {
  onSelectDisease: (className: string) => void;
}

export function LibraryPage({ onSelectDisease }: LibraryPageProps) {
  const [query, setQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'healthy' | 'diseased'>('all');

  const allProfiles = useMemo(() => Object.values(DISEASE_DATABASE), []);
  const filtered = useMemo(
    () => filterDiseaseLibrary(allProfiles, query, cropFilter, statusFilter),
    [allProfiles, query, cropFilter, statusFilter]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Botanical Pathology Library
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Reference profiles covering all {allProfiles.length} recognized classes across{' '}
            {ALL_CROPS.length} crop varieties.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
          Showing {filtered.length} of {allProfiles.length}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="library-search" className="sr-only">
            Search botanical pathology library
          </label>
          <input
            id="library-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by crop, disease, pathogen, or symptom..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-forest-700 focus:border-forest-700"
          />
        </div>

        <label htmlFor="library-crop" className="sr-only">
          Filter by crop species
        </label>
        <select
          id="library-crop"
          value={cropFilter}
          onChange={(e) => setCropFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-forest-700 focus:border-forest-700"
        >
          <option value="all">All crops ({ALL_CROPS.length})</option>
          {ALL_CROPS.map((crop) => (
            <option key={crop} value={crop}>
              {crop}
            </option>
          ))}
        </select>

        <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-md border border-slate-200 self-start md:self-auto">
          {(['all', 'healthy', 'diseased'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                statusFilter === status
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg py-16 px-6 text-center">
          <p className="text-sm font-medium text-slate-800">
            No matching botanical profiles found.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCropFilter('all');
              setStatusFilter('all');
            }}
            className="mt-3 text-sm font-medium text-forest-800 hover:text-forest-950 underline underline-offset-4 cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="py-3 px-6">Crop</th>
                  <th className="py-3 px-4">Condition</th>
                  <th className="py-3 px-4">Pathogen</th>
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4 hidden lg:table-cell">Primary Symptoms</th>
                  <th className="py-3 px-6 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((profile) => {
                  const severityText =
                    profile.severity === 'healthy'
                      ? 'Healthy'
                      : profile.severity === 'high'
                      ? 'High'
                      : 'Moderate';
                  const severityColor =
                    profile.severity === 'healthy'
                      ? 'text-forest-800'
                      : profile.severity === 'high'
                      ? 'text-red-700'
                      : 'text-amber-700';

                  return (
                    <tr
                      key={profile.className}
                      onClick={() => onSelectDisease(profile.className)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-6 font-medium text-slate-900 whitespace-nowrap">
                        {profile.crop}
                      </td>
                      <td className="py-3 px-4 text-slate-800 whitespace-nowrap">
                        {profile.condition}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {profile.pathogenType}
                      </td>
                      <td className={`py-3 px-4 text-xs font-medium whitespace-nowrap ${severityColor}`}>
                        {severityText}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 hidden lg:table-cell max-w-md truncate">
                        {profile.symptoms}
                      </td>
                      <td className="py-3 px-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectDisease(profile.className);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-forest-800 hover:text-forest-950 cursor-pointer"
                        >
                          View
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
