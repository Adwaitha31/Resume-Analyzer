'use client';

import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import UploadSection from '@/components/UploadSection';
import AnalysisResults from '@/components/AnalysisResults';
import Navbar from '@/components/Navbar';
import type { AnalysisResult } from '@/types/analysis';

type AppState = 'idle' | 'analyzing' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (file: File, jobDescription?: string) => {
    setAppState('analyzing');
    setError(null);
    setResults(null);

    const formData = new FormData();
    formData.append('resume', file);
    if (jobDescription) {
      formData.append('jobDescription', jobDescription);
    }

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed. Please try again.');
      }

      setResults(data);
      setAppState('results');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setError(message);
      setAppState('idle');
    }
  };

  const handleReset = () => {
    setAppState('idle');
    setResults(null);
    setError(null);
  };

  return (
    <div className="relative min-h-screen z-10">
      <Navbar onReset={appState === 'results' ? handleReset : undefined} />

      <main>
        {(appState === 'idle' || appState === 'analyzing') && (
          <>
            <HeroSection />
            <UploadSection
              onAnalyze={handleAnalyze}
              isAnalyzing={appState === 'analyzing'}
              error={error}
            />
          </>
        )}

        {appState === 'results' && results && (
          <AnalysisResults results={results} onReset={handleReset} />
        )}
      </main>

      <footer className="border-t border-white/5 mt-20 py-8 text-center">
        <p className="text-slate-600 text-sm">
          Built with{' '}
          <span className="text-brand-500">Groq · Llama 3.3</span>
          {' '}· AI Resume Analyzer
        </p>
      </footer>
    </div>
  );
}
