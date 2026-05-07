'use client';

import { AlertTriangle, XCircle } from 'lucide-react';

interface WeaknessesCardProps {
  weaknesses: string[];
}

export default function WeaknessesCard({ weaknesses }: WeaknessesCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 h-full">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-orange-500/15 flex items-center justify-center">
          <AlertTriangle className="w-4 h-4 text-orange-400" />
        </div>
        <h3 className="text-white font-display font-semibold">Weak Areas</h3>
        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-400 text-xs font-semibold border border-orange-500/20">
          {weaknesses.length}
        </span>
      </div>

      <ul className="space-y-3">
        {weaknesses.map((weakness, i) => (
          <li
            key={i}
            className="flex items-start gap-3 p-3 rounded-xl bg-orange-500/5 border border-orange-500/10 hover:border-orange-500/25 transition-colors duration-200"
          >
            <XCircle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
            <span className="text-slate-300 text-sm leading-relaxed">{weakness}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
