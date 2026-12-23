import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Geist, Geist_Mono } from 'next/font/google';
import AppShell from '@/components/layout/AppShell';
import './globals.css';
const sans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
export const metadata: Metadata = { title: 'Meeting Intelligence Hub', description: 'Meeting intelligence prototype with fictional data' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="en" className={`${sans.variable} ${mono.variable}`}><body><Suspense fallback={<div className="p-6 text-sm">Loading...</div>}><AppShell>{children}</AppShell></Suspense></body></html>;
}
