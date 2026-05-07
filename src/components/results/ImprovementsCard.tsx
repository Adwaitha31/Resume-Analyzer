'use client';

import { Lightbulb, ChevronRight } from 'lucide-react';
import type { Improvement } from '@/types/analysis';

interface ImprovementsCardProps {
  improvements: Improvement[];
}

const priorityConfig = {
  high: {
    label: 'High',
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/20',
    dot: 'bg-red-400',
    cardBorder: 'border-red-500/15',
  },
  medium: {
    label: 'Medium',
    bg: 'bg-yellow-500/10',
    text: 'text-yellow-400',
    border: 'border-yellow-500/20',
    dot: 'bg-yellow-400',
    cardBorder: 'border-yellow-500/15',
  },
  low: {
    label: 'Low',
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/20',
    dot: 'bg-green-400',
    cardBorder: 'border-green-500/15',
  },
};

export default function ImprovementsCard({ improvements }: ImprovementsCardProps) {
  // Sort by priority: high → medium → low
  const sorted = [...improvements].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-yellow-500/15 flex items-center justify-center">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
        </div>
        <h3 className="text-white font-display font-semibold">Improvement Suggestions</h3>
        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 text-xs font-semibold border border-yellow-500/20">
          {improvements.length} tips
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((improvement, i) => {
          const cfg = priorityConfig[improvement.priority] || priorityConfig.low;
          return (
            <div
              key={i}
              className={`rounded-xl border ${cfg.cardBorder} bg-white/[0.02] p-4 hover:bg-white/[0.04] transition-colors duration-200`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                  <span className="text-white text-sm font-semibold">{improvement.section}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${cfg.bg} ${cfg.text} border ${cfg.border}`}
                >
                  {cfg.label}
                </span>
              </div>

              {/* Suggestion */}
              <p className="text-slate-400 text-sm leading-relaxed">{improvement.suggestion}</p>

              {/* Priority indicator */}
              <div className="mt-3 flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                <span className={`text-xs ${cfg.text} font-medium`}>{cfg.label} Priority</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
