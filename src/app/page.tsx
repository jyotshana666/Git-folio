'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GitBranch, FolderOpen, Eye, FileText, ArrowRight } from 'lucide-react';
import { useGitHubStore } from '@/store/use-github-store';

export default function LandingPage() {
  const router = useRouter();
  const { dbUser, hasHydrated } = useGitHubStore();

  // Already logged in → go straight to dashboard
  useEffect(() => {
    if (!hasHydrated) return;
    if (dbUser) router.replace('/dashboard');
  }, [hasHydrated, dbUser, router]);

  const features = [
    {
      icon: <FolderOpen size={22} className="text-[hsl(var(--primary))]" />,
      title: 'Folder Organization',
      desc: 'Group repos into named folders — ML, Hackathons, College, OSS — stored in PostgreSQL across devices.',
    },
    {
      icon: <Eye size={22} className="text-[hsl(var(--primary))]" />,
      title: 'Visibility Management',
      desc: 'Bulk toggle private/public with smart fork and org detection. No surprises.',
    },
    {
      icon: <FileText size={22} className="text-[hsl(var(--primary))]" />,
      title: 'Profile README Builder',
      desc: 'Generate a full GitHub profile README from your repos. Live preview. Publish in one click.',
    },
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      {/* Nav */}
      <header className="header">
        <div className="header-brand">
          <GitBranch size={22} className="text-[hsl(var(--primary))]" />
          <span>Git-Folio</span>
        </div>
        <a href="/login" className="btn btn-primary btn-sm flex items-center gap-1.5">
          Get Started <ArrowRight size={13} />
        </a>
      </header>

      {/* Hero */}
      <main className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-5"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--foreground)), hsl(var(--primary)))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Organize. Manage. Showcase.
        </h1>
        <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-xl mx-auto mb-10">
          Git-Folio is your GitHub workspace — folders for every project category,
          bulk visibility controls, and a beautiful auto-generated profile README.
        </p>
        <a href="/login" className="btn btn-primary btn-md inline-flex items-center gap-2">
          Get Started with GitHub <ArrowRight size={16} />
        </a>
      </main>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-4 pb-24">
        <div className="features">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="mb-3">{f.icon}</div>
              <h3 className="text-base font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
