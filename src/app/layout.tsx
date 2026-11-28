import type { Metadata } from 'next';
import '../client/styles/globals.css';
import { Providers } from './providers';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Git-Folio — Organize. Manage. Showcase.',
  description: 'GitHub repo organizer with folders, visibility management, and README builder.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
