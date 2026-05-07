'use client';

import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, XCircle, AlertCircle, Lightbulb, TrendingUp } from 'lucide-react';
import type { JobMatchResult } from '@/types/analysis';

interface JDMatchCardProps {
  jobMatch: JobMatchResult;
}

function getMatchColor(score: number) {
  if (score >= 75) return { text: 'text-green-400', ring: '#4ade80', bg: 'bg-green-400/10', border: 'border-green-400/20' };
  if (score >= 50) return { text: 'text-yellow-400', ring: '#facc15', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' };
  return { text: 'text-red-400', ring: '#f87171', bg: 'bg-red-400/10', border: 'border-red-400/20' };
}

function getLikelihoodConfig(likelihood: string) {
  if (likelihood === 'High') return { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20', icon: '🟢' };
  if (likelihood === 'Medium') return { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/20', icon: '🟡' };
  return { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', icon: '🔴' };
}

function MatchRing({ score }: { score: number }) {
  const [animated, setAnimated] = useState(0);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const colors = getMatchColor(score);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 200);
    return () => clearTimeout(t);
  }, [score]);

  const offset = circumference - (animated / 100) * circumference;

  return (
    <div className="relative w-28 h-28">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
        <circle
          cx="50" cy="50" r={radius}
          fill="none" stroke={colors.ring} strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16,1,0.3,1)', filter: `drop-shadow(0 0 6px ${colors.ring}60)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-display font-bold ${colors.text}`}>{score}%</span>
        <span className="text-slate-500 text-xs">Match</span>
      </div>
    </div>
  );
}

const priorityConfig = {
  high: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', label: 'High' },
  medium: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/20', label: 'Medium' },
  low: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20', label: 'Low' },
};

export default function JDMatchCard({ jobMatch }: JDMatchCardProps) {
  const colors = getMatchColor(jobMatch.matchScore);
  const likelihood = getLikelihoodConfig(jobMatch.hiringLikelihood);

  return (
    <div className={`glass-card rounded-2xl p-6 border ${colors.border}`}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center">
          <Briefcase className="w-4 h-4 text-brand-400" />
        </div>
        <h3 className="text-white font-display font-semibold">Job Description Match</h3>
        <span className={`ml-auto px-2.5 py-0.5 rounded-full text-xs font-bold border ${likelihood.bg} ${likelihood.text} ${likelihood.border}`}>
          {likelihood.icon} {jobMatch.hiringLikelihood} Likelihood
        </span>
      </div>

      {/* Score + Verdict row */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
        <MatchRing score={jobMatch.matchScore} />
        <div className="flex-1 text-center sm:text-left">
          <p className={`text-lg font-semibold ${colors.text} mb-1`}>
            {jobMatch.matchScore >= 75 ? 'Strong Match!' : jobMatch.matchScore >= 50 ? 'Moderate Match' : 'Weak Match'}
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">{jobMatch.verdict}</p>
        </div>
      </div>

      {/* 2-col: Matched + Missing keywords */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Matched Keywords */}
        <div className="rounded-xl bg-green-500/5 border border-green-500/15 p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-semibold">Matched Keywords</span>
            <span className="ml-auto text-xs text-green-500/70 font-medium">{jobMatch.matchedKeywords.length}</span>
          </div>
          {jobMatch.matchedKeywords.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {jobMatch.matchedKeywords.map((kw) => (
                <span key={kw} className="px-2 py-0.5 rounded-md bg-green-500/10 text-green-300 text-xs border border-green-500/20 font-medium">
                  {kw}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-xs">No keyword matches found</p>
          )}
        </div>

        {/* Missing Keywords */}
        <div className="rounded-xl bg-red-500/5 border border-red-500/15 p-4">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-sm font-semibold">Missing Keywords</span>
            <span className="ml-auto text-xs text-red-500/70 font-medium">{jobMatch.missingKeywords.length}</span>
          </div>
          {jobMatch.missingKeywords.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {jobMatch.missingKeywords.map((kw) => (
                <span key={kw} className="px-2 py-0.5 rounded-md bg-red-500/10 text-red-300 text-xs border border-red-500/20 font-medium">
                  {kw}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-xs">No missing keywords — great!</p>
          )}
        </div>
      </div>

      {/* Matched / Missing Skills */}
      {(jobMatch.matchedSkills.length > 0 || jobMatch.missingSkills.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {jobMatch.matchedSkills.length > 0 && (
            <div className="rounded-xl bg-brand-500/5 border border-brand-500/15 p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-brand-400" />
                <span className="text-brand-400 text-sm font-semibold">Skills You Have</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {jobMatch.matchedSkills.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-md bg-brand-500/10 text-brand-300 text-xs border border-brand-500/20 font-medium">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>
          )}
          {jobMatch.missingSkills.length > 0 && (
            <div className="rounded-xl bg-orange-500/5 border border-orange-500/15 p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-orange-400" />
                <span className="text-orange-400 text-sm font-semibold">Skills to Learn</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {jobMatch.missingSkills.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-300 text-xs border border-orange-500/20 font-medium">
                    + {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tailored Improvements */}
      {jobMatch.tailoredImprovements.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-yellow-400" />
            <span className="text-white text-sm font-semibold">Tailored Suggestions for This Role</span>
          </div>
          <div className="space-y-2">
            {jobMatch.tailoredImprovements.map((tip, i) => {
              const cfg = priorityConfig[tip.priority];
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${cfg.bg} ${cfg.text} border ${cfg.border} flex-shrink-0 mt-0.5`}>
                    {cfg.label}
                  </span>
                  <p className="text-slate-400 text-sm leading-relaxed">{tip.suggestion}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
