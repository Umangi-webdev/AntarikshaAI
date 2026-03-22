import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import '@/styles/globals.css';
import AnimatedBackground from '@/components/AnimatedBackground';

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
});

import { Inter, IBM_Plex_Mono } from 'next/font/google';

const geistSans = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans', // keeping variable name to map safely
});

const geistMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  title: 'AntarikshaAI',
  description: 'AI mission analyst for ISRO',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen`}>
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
