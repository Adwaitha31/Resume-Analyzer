import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Resume Analyzer — Instant ATS-Optimized Resume Feedback',
  description:
    'Upload your resume and get instant AI-powered feedback. Identify strengths, fix weaknesses, boost your ATS score, and land more interviews.',
  keywords: 'resume analyzer, ATS checker, AI resume feedback, resume score, job application',
  openGraph: {
    title: 'AI Resume Analyzer',
    description: 'Get instant AI-powered resume feedback and ATS score.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {/* Background orbs for depth */}
        <div className="orb w-[600px] h-[600px] bg-brand-700 opacity-[0.07] top-[-200px] left-[-200px]" />
        <div className="orb w-[400px] h-[400px] bg-accent-600 opacity-[0.05] top-[30%] right-[-150px]" />
        <div className="orb w-[500px] h-[500px] bg-brand-600 opacity-[0.05] bottom-[-100px] left-[30%]" />
        {children}
      </body>
    </html>
  );
}
