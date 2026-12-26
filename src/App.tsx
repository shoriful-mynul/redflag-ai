import { useEffect, useRef, useState } from 'react';
import type { AnalysisResult, ContentCategory, Language } from '../shared/types.ts';
import { AboutPage } from './components/AboutPage.tsx';
import { AnalysisWorkspace } from './components/AnalysisWorkspace.tsx';
import { Header, type PageId } from './components/Header.tsx';
import { LandingPage } from './components/LandingPage.tsx';
import { ResultsDashboard } from './components/ResultsDashboard.tsx';
import { SafetyCenter } from './components/SafetyCenter.tsx';
import { UrlIntelligence } from './components/UrlIntelligence.tsx';
import type { DemoCase } from './data/demoCases.ts';
import { I18N } from './data/i18n.ts';

const LANG_STORAGE_KEY = 'redflag_ai_language';

function readStoredLanguage(): Language {
  try {
    const val = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (val === 'bn' || val === 'ur' || val === 'en') return val;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const [text, setText] = useState('');
  const [category, setCategory] = useState<ContentCategory>('general');
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [serverOffline, setServerOffline] = useState(false);

  const analyzeAbortRef = useRef<AbortController | null>(null);
  const analyzeSeqRef = useRef(0);
  const analyzeInFlightRef = useRef(false);

  const t = I18N[language];

  // Sync document language, RTL direction, title, and localStorage
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore
    }
  }, [language, t.metaTitle]);

  // One-time backend health check
  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('health failed'))))
      .then((data: { geminiConfigured?: boolean }) => {
        if (cancelled) return;
        setServerOffline(false);
        setGeminiConfigured(Boolean(data.geminiConfigured));
      })
      .catch(() => {
        if (cancelled) return;
        setServerOffline(true);
      });
    return () => {
      cancelled = true;
      analyzeAbortRef.current?.abort();
    };
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    setAnalysisError(null);
  };

  const handleLoadDemo = (demo: DemoCase) => {
    setCategory(demo.category);
    setText(demo.text[language]);
    setActiveDemoId(demo.id);
    setAnalysisError(null);
    navigate('analyze');
  };

  const handleTextChange = (val: string) => {
    setText(val);
    if (activeDemoId) setActiveDemoId(null);
    if (analysisError) setAnalysisError(null);
  };

  const handleStartAnalyze = (cat?: ContentCategory) => {
    if (cat) setCategory(cat);
    navigate('analyze');
  };

  const handleInspectUrlFromResults = (url: string) => {
    setPendingUrl(url);
    navigate('url');
  };

  const handleSendUrlToWorkspace = (url: string) => {
    setCategory('general');
    setText(url);
    setActiveDemoId(null);
    setAnalysisError(null);
    navigate('analyze');
  };

  const handleRunAnalysis = async () => {
    // Synchronous guard prevents rapid double-clicks / double-Enter before React state updates
    if (analyzeInFlightRef.current) return;

    const trimmed = text.trim();
    if (trimmed.length < 10) {
      setAnalysisError(t.workspace.minCharError);
      return;
    }
    if (text.length > 12_000) {
      setAnalysisError(t.workspace.charLimitExceeded);
      return;
    }

    analyzeAbortRef.current?.abort();
    const controller = new AbortController();
    analyzeAbortRef.current = controller;
    const reqSeq = analyzeSeqRef.current + 1;
    analyzeSeqRef.current = reqSeq;

    analyzeInFlightRef.current = true;
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          category,
          language,
        }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => null);
      if (analyzeSeqRef.current !== reqSeq) return;

      if (!res.ok || !data) {
        setAnalysisError(data?.error || t.workspace.networkError);
        return;
      }

      setAnalysisResult(data as AnalysisResult);
      setActivePage('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') return;
      if (analyzeSeqRef.current === reqSeq) {
        setAnalysisError(t.workspace.networkError);
      }
    } finally {
      if (analyzeSeqRef.current === reqSeq) {
        analyzeInFlightRef.current = false;
        setIsAnalyzing(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B14] text-slate-100">
      <Header
        activePage={activePage}
        onNavigate={navigate}
        language={language}
        onLanguageChange={handleLanguageChange}
        hasResults={analysisResult !== null}
        t={t}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <LandingPage
            language={language}
            t={t}
            onStartAnalyze={handleStartAnalyze}
            onOpenUrlCheck={() => navigate('url')}
            onLoadDemo={handleLoadDemo}
          />
        )}

        {activePage === 'analyze' && (
          <AnalysisWorkspace
            text={text}
            onTextChange={handleTextChange}
            category={category}
            onCategoryChange={setCategory}
            language={language}
            onLanguageChange={handleLanguageChange}
            activeDemoId={activeDemoId}
            onLoadDemo={handleLoadDemo}
            isAnalyzing={isAnalyzing}
            error={analysisError}
            geminiConfigured={geminiConfigured}
            serverOffline={serverOffline}
            onSubmit={handleRunAnalysis}
            t={t}
          />
        )}

        {activePage === 'results' && (
          <ResultsDashboard
            result={analysisResult}
            t={t}
            onNewAnalysis={() => navigate('analyze')}
            onInspectUrl={handleInspectUrlFromResults}
          />
        )}

        {activePage === 'url' && (
          <UrlIntelligence
            language={language}
            t={t}
            initialUrl={pendingUrl}
            onConsumeInitialUrl={() => setPendingUrl(null)}
            onSendToWorkspace={handleSendUrlToWorkspace}
          />
        )}

        {activePage === 'safety' && <SafetyCenter language={language} t={t} />}

        {activePage === 'about' && <AboutPage t={t} />}
      </main>

      <footer className="border-t border-[#1E2D4A]/70 bg-[#070B14]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="font-medium text-slate-300">{t.footer.copyright}</p>
          <p className="text-center sm:text-end">{t.footer.note}</p>
        </div>
      </footer>
    </div>
  );
}
