import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 60;

// ── Groq setup ────────────────────────────────────────────────────────────────
function getGroqApiKey() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    throw new Error(
      'GROQ_API_KEY is not set. Get a free key at console.groq.com and add it to .env.local'
    );
  }
  return apiKey;
}

// ── PDF text extraction ───────────────────────────────────────────────────────
async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const pdfParse = (await import('pdf-parse')).default;
    const data = await pdfParse(buffer);
    return data.text || '';
  } catch {
    throw new Error('Could not read the PDF. Make sure it is a valid, text-based PDF.');
  }
}

// ── Prompt builder ────────────────────────────────────────────────────────────
function buildPrompt(resumeText: string, jobDescription?: string): string {
  const jdSection = jobDescription
    ? `
JOB DESCRIPTION TO MATCH AGAINST:
"""
${jobDescription.slice(0, 3000)}
"""
`
    : '';

  const jdInstructions = jobDescription
    ? `
ADDITIONALLY, since a job description is provided, include a "jobMatch" field in the JSON with this structure:
"jobMatch": {
  "matchScore": <integer 0-100, how well the resume matches the JD>,
  "verdict": "2-sentence verdict on the match quality and main gaps",
  "matchedKeywords": ["keyword1", "keyword2", ...], // important JD keywords found in resume
  "missingKeywords": ["keyword1", "keyword2", ...], // important JD keywords NOT in resume
  "matchedSkills": ["skill1", "skill2", ...], // technical skills required by JD that candidate has
  "missingSkills": ["skill1", "skill2", ...], // technical skills required by JD that candidate lacks
  "tailoredImprovements": [
    { "suggestion": "Specific actionable tip for this exact job role", "priority": "high" },
    { "suggestion": "Another tailored tip", "priority": "medium" },
    { "suggestion": "Another tailored tip", "priority": "low" }
  ],
  "hiringLikelihood": "High | Medium | Low"
}
`
    : `
Do NOT include a "jobMatch" field since no job description was provided.
`;

  return `You are an expert technical recruiter and ATS (Applicant Tracking System) specialist with 15+ years of experience reviewing software engineering resumes.

Analyze the following resume text thoroughly and return a structured JSON response. Be specific, honest, and actionable.

RESUME TEXT:
"""
${resumeText}
"""
${jdSection}
Return ONLY a valid JSON object with this exact structure (no markdown, no explanation, no code blocks):
{
  "candidateName": "Full name from resume, or 'Not Found' if missing",
  "overallSummary": "2-3 sentence professional summary of this candidate",
  "atsScore": <integer 0-100>,
  "atsBreakdown": {
    "keywordOptimization": <integer 0-100>,
    "skillsSection": <integer 0-100>,
    "projectDescriptions": <integer 0-100>,
    "resumeStructure": <integer 0-100>,
    "technicalRelevance": <integer 0-100>
  },
  "strengths": [
    "Specific strength 1 with detail",
    "Specific strength 2 with detail",
    "Specific strength 3 with detail",
    "Specific strength 4 with detail"
  ],
  "weaknesses": [
    "Specific weakness 1 with context",
    "Specific weakness 2 with context",
    "Specific weakness 3 with context"
  ],
  "missingSkills": [
    { "category": "Cloud & DevOps", "skills": ["AWS", "Docker", "Kubernetes"] },
    { "category": "Backend & Databases", "skills": ["PostgreSQL", "Redis"] },
    { "category": "Testing & Quality", "skills": ["Jest", "Cypress"] }
  ],
  "improvements": [
    { "section": "Work Experience", "suggestion": "Quantify achievements with metrics", "priority": "high" },
    { "section": "Skills Section", "suggestion": "Group skills by category for better ATS parsing", "priority": "medium" }
  ],
  "detectedSkills": ["List", "of", "all", "technical", "skills", "found"],
  "experienceLevel": "Fresher | Junior (0-2 years) | Mid-Level (2-5 years) | Senior (5+ years)",
  "targetRoles": ["Most suitable role 1", "Most suitable role 2", "Most suitable role 3"]
}
${jdInstructions}
IMPORTANT RULES:
- ATS score must reflect real ATS software behavior
- Be specific and constructive, not generic
- improvements must be concrete and actionable
- Return ONLY the JSON, nothing else`;
}

// ── Call Groq API ─────────────────────────────────────────────────────────────
async function callGroq(prompt: string): Promise<string> {
  const apiKey = getGroqApiKey();

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 3000,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const msg = (errorData as any)?.error?.message || response.statusText;
    throw new Error(`Groq API error: ${msg}`);
  }

  const data = await response.json() as {
    choices: Array<{ message: { content: string } }>;
  };
  return data.choices[0]?.message?.content || '';
}

// ── Main handler ──────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume') as File | null;
    const jobDescription = formData.get('jobDescription') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'No resume file uploaded.' }, { status: 400 });
    }

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      return NextResponse.json(
        { error: 'Only PDF files are supported. Please upload a PDF resume.' },
        { status: 400 }
      );
    }

    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: 'File size exceeds 5MB. Please upload a smaller PDF.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const resumeText = await extractTextFromPDF(buffer);

    if (!resumeText.trim() || resumeText.trim().length < 50) {
      return NextResponse.json(
        {
          error:
            'Could not extract readable text from the PDF. Make sure your resume is a text-based PDF (not a scanned image).',
        },
        { status: 422 }
      );
    }

    const truncatedText = resumeText.slice(0, 8000);
    const jd = jobDescription?.trim() || undefined;

    const prompt = buildPrompt(truncatedText, jd);
    const responseText = await callGroq(prompt);

    // Parse JSON
    let analysisData;
    try {
      const cleaned = responseText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      analysisData = JSON.parse(cleaned);
    } catch {
      console.error('Groq raw response:', responseText);
      return NextResponse.json(
        { error: 'AI returned an unexpected format. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(analysisData, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    console.error('[/api/analyze] Error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
