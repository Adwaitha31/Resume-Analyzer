'use client';

import { useEffect, useState } from 'react';
import type { ATSBreakdown } from '@/types/analysis';
import { TrendingUp } from 'lucide-react';

interface ATSScoreCardProps {
  score: number;
  breakdown: ATSBreakdown;
}

const breakdownLabels: Record<keyof ATSBreakdown, string> = {
  keywordOptimization: 'Keyword Optimization',
  skillsSection: 'Skills Section',
  projectDescriptions: 'Project Descriptions',
  resumeStructure: 'Resume Structure',
  technicalRelevance: 'Technical Relevance',
};

function getScoreColor(score: number) {
  if (score >= 80) return { text: 'text-green-400', bar: 'bg-green-400', ring: '#4ade80' };
  if (score >= 60) return { text: 'text-yellow-400', bar: 'bg-yellow-400', ring: '#facc15' };
  if (score >= 40) return { text: 'text-orange-400', bar: 'bg-orange-400', ring: '#fb923c' };
  return { text: 'text-red-400', bar: 'bg-red-400', ring: '#f87171' };
}

function getScoreLabel(score: number) {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Work';
}

function CircularScore({ score }: { score: number }) {
  const [animated, setAnimated] = useState(0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const colors = getScoreColor(score);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 200);
    return () => clearTimeout(timer);
  }, [score]);

  const strokeDashoffset = circumference - (animated / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          {/* Track */}
          <circle
            cx="60" cy="60" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="10"
          />
          {/* Progress */}
          <circle
            cx="60" cy="60" r={radius}
            fill="none"
            stroke={colors.ring}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16,1,0.3,1)' }}
            filter={`drop-shadow(0 0 8px ${colors.ring}60)`}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-display font-bold ${colors.text}`}>{score}</span>
          <span className="text-slate-500 text-xs">/100</span>
        </div>
      </div>
      <div className={`mt-2 text-sm font-semibold ${colors.text}`}>{getScoreLabel(score)}</div>
      <div className="text-slate-500 text-xs mt-0.5">ATS Score</div>
    </div>
  );
}

export default function ATSScoreCard({ score, breakdown }: ATSScoreCardProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="glass-card rounded-2xl p-6 h-full neon-border">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-brand-400" />
        <h3 className="text-white font-display font-semibold">ATS Score</h3>
      </div>

      <div className="flex justify-center mb-8">
        <CircularScore score={score} />
      </div>

      {/* Breakdown bars */}
      <div className="space-y-3">
        {(Object.keys(breakdownLabels) as Array<keyof ATSBreakdown>).map((key) => {
          const value = breakdown[key];
          const colors = getScoreColor(value);
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-slate-400 text-xs">{breakdownLabels[key]}</span>
                <span className={`text-xs font-semibold ${colors.text}`}>{value}</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full ${colors.bar} rounded-full progress-fill`}
                  style={{ width: mounted ? `${value}%` : '0%' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
