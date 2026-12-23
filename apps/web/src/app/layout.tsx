import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'PathCraft — AI Career Navigator & Skill-Gap Mapping Platform',
  description:
    'Real-time career GPS mapping student curiosities and stream choices to deterministic DAG learning roadmaps with 100% free OER resources.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-50 text-slate-900 min-h-screen antialiased selection:bg-indigo-100 selection:text-indigo-900 font-sans">
        {children}
      </body>
    </html>
  );
}
