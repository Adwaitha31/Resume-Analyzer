'use client';

import { Code2, Plus } from 'lucide-react';
import type { SkillCategory } from '@/types/analysis';

interface MissingSkillsCardProps {
  missingSkills: SkillCategory[];
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  default: { bg: 'bg-brand-500/10', text: 'text-brand-300', border: 'border-brand-500/20' },
  cloud: { bg: 'bg-sky-500/10', text: 'text-sky-300', border: 'border-sky-500/20' },
  backend: { bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/20' },
  testing: { bg: 'bg-green-500/10', text: 'text-green-300', border: 'border-green-500/20' },
  frontend: { bg: 'bg-pink-500/10', text: 'text-pink-300', border: 'border-pink-500/20' },
  mobile: { bg: 'bg-orange-500/10', text: 'text-orange-300', border: 'border-orange-500/20' },
};

function getCategoryStyle(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('cloud') || lower.includes('devops')) return categoryColors.cloud;
  if (lower.includes('backend') || lower.includes('database')) return categoryColors.backend;
  if (lower.includes('test')) return categoryColors.testing;
  if (lower.includes('frontend') || lower.includes('ui')) return categoryColors.frontend;
  if (lower.includes('mobile')) return categoryColors.mobile;
  return categoryColors.default;
}

export default function MissingSkillsCard({ missingSkills }: MissingSkillsCardProps) {
  const totalMissing = missingSkills.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-accent-600/15 flex items-center justify-center">
          <Code2 className="w-4 h-4 text-accent-400" />
        </div>
        <h3 className="text-white font-display font-semibold">Missing Skills</h3>
        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-accent-600/10 text-accent-400 text-xs font-semibold border border-accent-600/20">
          {totalMissing} skills
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {missingSkills.map((category) => {
          const style = getCategoryStyle(category.category);
          return (
            <div
              key={category.category}
              className={`rounded-xl border ${style.border} p-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-200`}
            >
              <h4 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${style.text}`}>
                {category.category}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${style.bg} ${style.text} border ${style.border}`}
                  >
                    <Plus className="w-3 h-3" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
