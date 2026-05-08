'use client';

import { FileText, Briefcase, User, Layers } from 'lucide-react';

interface SummaryCardProps {
  summary: string;
  experienceLevel: string;
  targetRoles: string[];
  detectedDomain: string;
}

export default function SummaryCard({ summary, experienceLevel, targetRoles, detectedDomain }: SummaryCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 h-full">
      <div className="flex items-center gap-2 mb-5">
        <FileText className="w-5 h-5 text-brand-400" />
        <h3 className="text-white font-display font-semibold">Resume Overview</h3>
      </div>

      {/* Summary text */}
      <p className="text-slate-400 leading-relaxed text-sm mb-6">{summary}</p>

      {/* Detected domain + Experience level */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-accent-500/10 border border-accent-500/20">
          <Layers className="w-4 h-4 text-accent-400" />
          <div>
            <p className="text-slate-500 text-xs">Detected Domain</p>
            <p className="text-white text-sm font-semibold">{detectedDomain}</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-brand-500/10 border border-brand-500/20">
          <User className="w-4 h-4 text-brand-400" />
          <div>
            <p className="text-slate-500 text-xs">Experience Level</p>
            <p className="text-white text-sm font-semibold">{experienceLevel}</p>
          </div>
        </div>
      </div>

      {/* Target Roles */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Briefcase className="w-4 h-4 text-slate-500" />
          <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">
            Best Suited Roles
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {targetRoles.map((role, i) => (
            <span
              key={i}
              className="tag-pill bg-gradient-to-r from-brand-500/15 to-accent-500/15 border border-brand-500/20 text-brand-300"
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
