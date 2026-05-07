'use client';

import { Brain, FileText, Sparkles } from 'lucide-react';

interface NavbarProps {
  onReset?: () => void;
}

export default function Navbar({ onReset }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-surface-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-glow">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-surface-900 pulse-dot" />
            </div>
            <div>
              <span className="text-white font-display font-bold text-lg leading-none">
                ResumeAI
              </span>
              <p className="text-slate-500 text-xs leading-none mt-0.5">Powered by Groq</p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span className="text-xs text-slate-400 font-medium">AI-Powered Analysis</span>
            </div>
            {onReset && (
              <button
                onClick={onReset}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-brand-500/30 text-brand-400 text-sm font-medium hover:bg-brand-500/10 hover:border-brand-500/60 transition-all duration-200"
              >
                <FileText className="w-4 h-4" />
                <span>Analyze New</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
