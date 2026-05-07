'use client';

import { Zap, Target, TrendingUp, Shield } from 'lucide-react';

const features = [
  { icon: Zap, label: 'Instant Analysis', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { icon: Target, label: 'ATS Score', color: 'text-brand-400', bg: 'bg-brand-400/10' },
  { icon: TrendingUp, label: 'Career Tips', color: 'text-green-400', bg: 'bg-green-400/10' },
  { icon: Shield, label: 'Secure Upload', color: 'text-purple-400', bg: 'bg-purple-400/10' },
];

export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-12 px-4 text-center overflow-hidden">
      {/* Glowing backdrop */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          <span className="text-brand-400 text-sm font-medium">AI-Powered · Free to Use · Instant Results</span>
        </div>

        {/* Heading */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Analyze Your Resume
          <br />
          <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-accent-400 bg-clip-text text-transparent glow-text">
            With AI Precision
          </span>
        </h1>

        {/* Sub-heading */}
        <p className="text-slate-400 text-xl sm:text-2xl max-w-2xl mx-auto leading-relaxed mb-12">
          Upload your PDF resume and get an instant{' '}
          <strong className="text-slate-300">ATS score</strong>, skill gap analysis, and
          actionable improvements — powered by Groq AI.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {features.map(({ icon: Icon, label, color, bg }) => (
            <div
              key={label}
              className={`flex items-center gap-2 px-4 py-2 rounded-full ${bg} border border-white/10`}
            >
              <Icon className={`w-4 h-4 ${color}`} />
              <span className="text-sm text-slate-300 font-medium">{label}</span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex flex-col items-center gap-2">
          <span className="text-slate-600 text-xs uppercase tracking-wider font-medium">Upload below</span>
          <div className="w-px h-10 bg-gradient-to-b from-brand-500/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
