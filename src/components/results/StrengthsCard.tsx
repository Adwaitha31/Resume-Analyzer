'use client';

import { CheckCircle2, ThumbsUp } from 'lucide-react';

interface StrengthsCardProps {
  strengths: string[];
}

export default function StrengthsCard({ strengths }: StrengthsCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 h-full">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-green-500/15 flex items-center justify-center">
          <ThumbsUp className="w-4 h-4 text-green-400" />
        </div>
        <h3 className="text-white font-display font-semibold">Strengths</h3>
        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-semibold border border-green-500/20">
          {strengths.length}
        </span>
      </div>

      <ul className="space-y-3">
        {strengths.map((strength, i) => (
          <li
            key={i}
            className="flex items-start gap-3 p-3 rounded-xl bg-green-500/5 border border-green-500/10 hover:border-green-500/25 transition-colors duration-200"
          >
            <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
            <span className="text-slate-300 text-sm leading-relaxed">{strength}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
