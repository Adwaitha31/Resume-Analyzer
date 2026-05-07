'use client';

import { useState, useCallback } from 'react';
import { useDropzone, FileRejection } from 'react-dropzone';
import {
  Upload, FileText, X, AlertCircle, Loader2,
  CheckCircle2, Sparkles, ClipboardPaste, ChevronDown, ChevronUp
} from 'lucide-react';

interface UploadSectionProps {
  onAnalyze: (file: File, jobDescription?: string) => void;
  isAnalyzing: boolean;
  error: string | null;
}

export default function UploadSection({ onAnalyze, isAnalyzing, error }: UploadSectionProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [showJD, setShowJD] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {
    setLocalError(null);
    if (fileRejections.length > 0) {
      setLocalError('Only PDF files are accepted. Please choose a valid PDF.');
      return;
    }
    const file = acceptedFiles[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setLocalError('File is too large. Maximum size is 5MB.');
      return;
    }
    setSelectedFile(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    disabled: isAnalyzing,
  });

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setLocalError(null);
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      onAnalyze(selectedFile, jobDescription.trim() || undefined);
    }
  };

  const displayError = error || localError;
  const hasJD = jobDescription.trim().length > 0;

  return (
    <section className="max-w-2xl mx-auto px-4 pb-20 space-y-4">
      {/* Resume Upload Card */}
      <div className="glass-card rounded-2xl p-8 neon-border">
        <div
          {...getRootProps()}
          className={`upload-zone border-2 border-dashed rounded-xl p-10 cursor-pointer text-center transition-all duration-300 ${
            isDragActive
              ? 'border-brand-400 bg-brand-400/5 dragging'
              : selectedFile
              ? 'border-green-500/40 bg-green-500/5'
              : 'border-white/10 hover:border-brand-500/40'
          } ${isAnalyzing ? 'opacity-60 cursor-not-allowed' : ''}`}
        >
          <input {...getInputProps()} id="resume-upload" />

          {!selectedFile ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${isDragActive ? 'bg-brand-500/20 scale-110' : 'bg-white/5'}`}>
                  <Upload className={`w-9 h-9 transition-colors duration-300 ${isDragActive ? 'text-brand-400' : 'text-slate-500'}`} />
                </div>
                {isDragActive && (
                  <div className="absolute inset-0 rounded-2xl border-2 border-brand-400 animate-ping opacity-50" />
                )}
              </div>
              <div>
                <p className="text-white font-semibold text-lg mb-1">
                  {isDragActive ? 'Drop your resume here!' : 'Drop your resume here'}
                </p>
                <p className="text-slate-500 text-sm">
                  or <span className="text-brand-400 font-medium hover:underline">browse files</span>
                </p>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-xs">
                <span>PDF only</span><span>·</span>
                <span>Max 5MB</span><span>·</span>
                <span>Text-based PDF required</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-green-500/15 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                <FileText className="w-7 h-7 text-green-400" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-white font-semibold truncate">{selectedFile.name}</p>
                <p className="text-slate-500 text-sm mt-0.5">{(selectedFile.size / 1024).toFixed(1)} KB · PDF</p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-green-400 text-xs font-medium">Ready to analyze</span>
                </div>
              </div>
              {!isAnalyzing && (
                <button
                  onClick={handleRemoveFile}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center text-slate-500 hover:text-red-400 transition-all duration-200 flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Error */}
        {displayError && (
          <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-300 text-sm leading-relaxed">{displayError}</p>
          </div>
        )}

        {/* JD Toggle */}
        <button
          onClick={() => setShowJD(!showJD)}
          disabled={isAnalyzing}
          className={`w-full mt-5 flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-200 text-sm font-medium ${
            showJD
              ? 'border-brand-500/40 bg-brand-500/8 text-brand-300'
              : 'border-white/10 bg-white/3 text-slate-400 hover:border-white/20 hover:text-slate-300'
          }`}
        >
          <div className="flex items-center gap-2">
            <ClipboardPaste className="w-4 h-4" />
            <span>
              {hasJD
                ? '✓ Job description added — match analysis included'
                : 'Add Job Description for match analysis'}
            </span>
            {hasJD && !showJD && (
              <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-400 text-xs font-bold border border-brand-500/30">
                JD Added
              </span>
            )}
          </div>
          {showJD ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* JD Textarea — collapsible */}
        {showJD && (
          <div className="mt-3 space-y-2">
            <textarea
              id="job-description-input"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              disabled={isAnalyzing}
              placeholder={`Paste the full job description here…\n\nExample:\n"We are looking for a Full Stack Developer with experience in React, Node.js, PostgreSQL, and AWS. The candidate should have 2+ years of experience building scalable web applications…"`}
              rows={8}
              className="w-full bg-white/3 border border-white/10 rounded-xl px-4 py-3 text-slate-300 placeholder-slate-600 text-sm leading-relaxed focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 resize-none transition-all duration-200 font-mono"
            />
            <div className="flex items-center justify-between">
              <p className="text-slate-600 text-xs">
                Paste any job posting — LinkedIn, Naukri, company career page, etc.
              </p>
              <span className={`text-xs font-medium ${jobDescription.length > 50 ? 'text-brand-400' : 'text-slate-600'}`}>
                {jobDescription.length} chars
              </span>
            </div>
            {jobDescription.trim().length > 0 && jobDescription.trim().length < 50 && (
              <p className="text-yellow-500/80 text-xs flex items-center gap-1.5">
                <AlertCircle className="w-3 h-3" />
                Add more detail for a better match analysis (at least 50 characters)
              </p>
            )}
          </div>
        )}

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={!selectedFile || isAnalyzing}
          id="analyze-button"
          className={`w-full mt-5 py-4 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center gap-3 ${
            selectedFile && !isAnalyzing
              ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:from-brand-500 hover:to-brand-400 shadow-glow hover:shadow-glow-lg hover:-translate-y-0.5 active:translate-y-0'
              : 'bg-white/5 text-slate-600 cursor-not-allowed border border-white/5'
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{hasJD ? 'Analyzing Resume + JD Match…' : 'Analyzing with Groq AI…'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>{hasJD ? 'Analyze Resume + Match to JD' : 'Analyze My Resume'}</span>
            </>
          )}
        </button>

        {!isAnalyzing && (
          <p className="text-center text-slate-600 text-xs mt-4">
            Your data is processed securely and never stored
          </p>
        )}
      </div>

      {/* Analyzing overlay */}
      {isAnalyzing && (
        <div className="glass-card rounded-2xl p-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-brand-500/20" />
              <div className="absolute inset-0 rounded-full border-4 border-t-brand-500 animate-spin" />
              <div className="absolute inset-2 rounded-full bg-brand-500/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-brand-400" />
              </div>
            </div>
            <div>
              <p className="text-white font-semibold">Groq AI is reading your resume…</p>
              <p className="text-slate-500 text-sm mt-1">
                {hasJD
                  ? 'Extracting text · Analyzing skills · Matching to JD · Calculating scores'
                  : 'Extracting text · Analyzing skills · Calculating ATS score'}
              </p>
            </div>
            <AnalyzingSteps hasJD={hasJD} />
          </div>
        </div>
      )}
    </section>
  );
}

function AnalyzingSteps({ hasJD }: { hasJD: boolean }) {
  const steps = [
    'Parsing PDF content',
    'Identifying technical skills',
    'Evaluating ATS compatibility',
    ...(hasJD ? ['Matching against job description'] : []),
    'Generating personalized feedback',
  ];

  return (
    <div className="w-full mt-2 space-y-2">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-3">
          <Loader2
            className="w-4 h-4 text-brand-400 animate-spin flex-shrink-0"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
          <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full shimmer"
              style={{ width: `${100 - i * 18}%` }}
            />
          </div>
          <span className="text-slate-500 text-xs w-48 text-left">{step}</span>
        </div>
      ))}
    </div>
  );
}
