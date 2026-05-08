export interface AnalysisResult {
  candidateName: string;
  overallSummary: string;
  detectedDomain: string;
  atsScore: number;
  atsBreakdown: ATSBreakdown;
  strengths: string[];
  weaknesses: string[];
  missingSkills: SkillCategory[];
  improvements: Improvement[];
  detectedSkills: string[];
  experienceLevel: string;
  targetRoles: string[];
  jobMatch?: JobMatchResult;
}

export interface ATSBreakdown {
  keywordOptimization: number;
  skillsSection: number;
  achievementsImpact: number;
  resumeStructure: number;
  domainRelevance: number;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Improvement {
  section: string;
  suggestion: string;
  priority: 'high' | 'medium' | 'low';
}

export interface JobMatchResult {
  matchScore: number;
  verdict: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  matchedSkills: string[];
  missingSkills: string[];
  tailoredImprovements: TailoredImprovement[];
  hiringLikelihood: 'High' | 'Medium' | 'Low';
}

export interface TailoredImprovement {
  suggestion: string;
  priority: 'high' | 'medium' | 'low';
}
