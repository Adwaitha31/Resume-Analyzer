'use client';

import { Cpu } from 'lucide-react';

interface DetectedSkillsCardProps {
  skills: string[];
}

// Simple color mapping for common tech skills
function getSkillColor(skill: string): string {
  const s = skill.toLowerCase();
  if (['react', 'next.js', 'vue', 'angular', 'svelte', 'html', 'css', 'javascript', 'typescript'].some(k => s.includes(k)))
    return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20';
  if (['python', 'django', 'flask', 'fastapi'].some(k => s.includes(k)))
    return 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20';
  if (['java', 'spring', 'kotlin'].some(k => s.includes(k)))
    return 'bg-orange-500/10 text-orange-300 border-orange-500/20';
  if (['node', 'express', 'deno'].some(k => s.includes(k)))
    return 'bg-green-500/10 text-green-300 border-green-500/20';
  if (['sql', 'mysql', 'postgres', 'mongodb', 'redis', 'firebase'].some(k => s.includes(k)))
    return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
  if (['docker', 'kubernetes', 'aws', 'gcp', 'azure', 'terraform'].some(k => s.includes(k)))
    return 'bg-sky-500/10 text-sky-300 border-sky-500/20';
  if (['git', 'github', 'gitlab', 'ci/cd', 'jenkins'].some(k => s.includes(k)))
    return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
  if (['c++', 'c#', 'rust', 'go', 'golang'].some(k => s.includes(k)))
    return 'bg-rose-500/10 text-rose-300 border-rose-500/20';
  return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
}

export default function DetectedSkillsCard({ skills }: DetectedSkillsCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center">
          <Cpu className="w-4 h-4 text-brand-400" />
        </div>
        <h3 className="text-white font-display font-semibold">Detected Skills</h3>
        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold border border-brand-500/20">
          {skills.length} found
        </span>
      </div>

      {skills.length === 0 ? (
        <p className="text-slate-500 text-sm">No skills detected. Make sure your resume has a clear Skills section.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className={`tag-pill border text-xs ${getSkillColor(skill)}`}
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
