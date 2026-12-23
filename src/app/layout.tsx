import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Be_Vietnam_Pro } from 'next/font/google';
import AppShell from '@/components/layout/AppShell';
import './globals.css';
const font = Be_Vietnam_Pro({ subsets: ['latin','vietnamese'], weight: ['400','500','600','700'], variable: '--font-be-vietnam', display: 'swap' });
export const metadata: Metadata = { title: 'Meeting Hub | Không gian quản trị cuộc họp', description: 'Nền tảng quản trị cuộc họp với dữ liệu mô phỏng' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="vi" className={font.variable}><body><Suspense fallback={<div className="p-6 text-sm">Đang tải ứng dụng...</div>}><AppShell>{children}</AppShell></Suspense></body></html>;
}
