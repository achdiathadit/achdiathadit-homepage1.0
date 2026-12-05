import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { resume } from '@/content/resume';
import './globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

const title = `${resume.name} — ${resume.role}`;

export const metadata: Metadata = {
  metadataBase: new URL('https://achdiathadit.vercel.app'),
  title,
  description: resume.tagline,
  openGraph: { title, description: resume.tagline, type: 'profile', url: '/' },
  twitter: { card: 'summary', title, description: resume.tagline },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${sans.variable} ${mono.variable}`}>
      <body className='font-sans'>{children}</body>
    </html>
  );
}
