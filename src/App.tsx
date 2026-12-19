import { useEffect, useState } from 'react';
import { INITIAL_SCAN_HISTORY, SampleSpecimen } from './data/samples';
import { ScanFeedback, ScanRecord } from './utils/diagnostics';
import { AppRoute, Header } from './components/Header';
import { OverviewPage } from './components/OverviewPage';
import { DashboardPage } from './components/DashboardPage';
import { DiseaseReportPage } from './components/DiseaseReportPage';
import { ComparePage } from './components/ComparePage';
import { LibraryPage } from './components/LibraryPage';
import { IssueModal } from './components/IssueModal';
import { ChatMessageItem, LeafliyAssistant } from './components/LeafliyAssistant';

const STORAGE_KEYS = {
  history: 'leaflens_scan_history_v1',
  chat: 'leaflens_chat_history_v1',
  issues: 'leaflens_issue_reports_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>('overview');
  const [history, setHistory] = useState<ScanRecord[]>(() =>
    loadJson<ScanRecord[]>(STORAGE_KEYS.history, INITIAL_SCAN_HISTORY)
  );
  const [chatMessages, setChatMessages] = useState<ChatMessageItem[]>(() =>
    loadJson<ChatMessageItem[]>(STORAGE_KEYS.chat, [])
  );

  const [selectedSample, setSelectedSample] = useState<SampleSpecimen | null>(null);
  const [activeReportClass, setActiveReportClass] = useState<string>('Tomato___Early_blight');
  const [activeReportScan, setActiveReportScan] = useState<ScanRecord | null>(null);
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('dashboard');
  const [compareBaselineId, setCompareBaselineId] = useState<string | null>(null);
  const [issueModalOpen, setIssueModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      // ignore storage quota failures gracefully
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(chatMessages));
    } catch {
      // ignore storage quota failures gracefully
    }
  }, [chatMessages]);

  const navigateTo = (next: AppRoute) => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setRoute(next);
  };

  const handleOpenReport = (className: string, scanRecord?: ScanRecord) => {
    setPreviousRoute(route === 'report' ? previousRoute : route);
    setActiveReportClass(className);
    setActiveReportScan(scanRecord ?? null);
    navigateTo('report');
  };

  const handleStartCompare = (scanId: string) => {
    setCompareBaselineId(scanId);
    navigateTo('compare');
  };

  const handleSelectSampleFromOverview = (specimen: SampleSpecimen) => {
    setSelectedSample(specimen);
    navigateTo('dashboard');
  };

  const handleScanComplete = (record: ScanRecord) => {
    setHistory((prev) => [record, ...prev]);
  };

  const handleFeedback = (scanId: string, feedback: ScanFeedback) => {
    setHistory((prev) =>
      prev.map((item) => (item.id === scanId ? { ...item, feedback } : item))
    );
  };

  const handleDeleteScan = (scanId: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== scanId));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleAddChatMessage = (role: 'user' | 'assistant', content: string) => {
    const newMsg: ChatMessageItem = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role,
      content,
      timestamp: new Date().toISOString(),
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const handleClearChat = () => {
    setChatMessages([]);
  };

  const handleSubmitIssue = (issue: {
    email: string;
    category: string;
    description: string;
  }) => {
    const existing = loadJson<Array<typeof issue & { id: string; timestamp: string }>>(
      STORAGE_KEYS.issues,
      []
    );
    const updated = [
      { ...issue, id: `issue-${Date.now()}`, timestamp: new Date().toISOString() },
      ...existing,
    ];
    try {
      window.localStorage.setItem(STORAGE_KEYS.issues, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeRoute={route}
        onNavigate={navigateTo}
        onOpenIssueModal={() => setIssueModalOpen(true)}
        onStartScan={() => navigateTo('dashboard')}
      />

      <main className="flex-1">
        {route === 'overview' && (
          <OverviewPage
            onStartScan={() => navigateTo('dashboard')}
            onBrowseLibrary={() => navigateTo('library')}
            onOpenCompare={() => navigateTo('compare')}
            onSelectSample={handleSelectSampleFromOverview}
          />
        )}

        {route === 'dashboard' && (
          <DashboardPage
            history={history}
            selectedSample={selectedSample}
            onClearSelectedSample={() => setSelectedSample(null)}
            onScanComplete={handleScanComplete}
            onViewReport={handleOpenReport}
            onStartCompare={handleStartCompare}
            onFeedback={handleFeedback}
            onDeleteScan={handleDeleteScan}
            onClearHistory={handleClearHistory}
          />
        )}

        {route === 'compare' && (
          <ComparePage
            history={history}
            initialPreviousScanId={compareBaselineId}
            onScanComplete={handleScanComplete}
            onViewReport={handleOpenReport}
          />
        )}

        {route === 'library' && (
          <LibraryPage onSelectDisease={(className) => handleOpenReport(className)} />
        )}

        {route === 'report' && (
          <DiseaseReportPage
            className={activeReportClass}
            scanRecord={activeReportScan}
            onBack={() => navigateTo(previousRoute)}
            onCompare={handleStartCompare}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:pb-6 sm:pr-40 lg:pr-44 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>LeafLens AI · Plant Disease Detection &amp; Botanical Diagnostics</div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('library')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Pathology Library
            </button>
            <button
              type="button"
              onClick={() => navigateTo('compare')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Recovery Comparison
            </button>
            <button
              type="button"
              onClick={() => setIssueModalOpen(true)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Report Issue
            </button>
          </div>
        </div>
      </footer>

      <IssueModal
        open={issueModalOpen}
        onClose={() => setIssueModalOpen(false)}
        onSubmitIssue={handleSubmitIssue}
      />

      <LeafliyAssistant
        messages={chatMessages}
        latestScan={history[0] ?? null}
        onAddMessage={handleAddChatMessage}
        onClearMessages={handleClearChat}
      />
    </div>
  );
}
