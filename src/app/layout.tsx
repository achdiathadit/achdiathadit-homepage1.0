import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { resume } from '@/content/resume';
import { ThemeToggle, themeScript } from '@/components/ThemeToggle';
import './globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

const title = `${resume.name} — ${resume.role}`;

export const metadata: Metadata = {
  metadataBase: new URL('https://achdiathadit.vercel.app'),
  title,
  description: resume.tagline,
  openGraph: { title, description: resume.tagline, type: 'profile', url: '/' },
  twitter: { card: 'summary_large_image', title, description: resume.tagline },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className='font-sans'>
        <ThemeToggle />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
