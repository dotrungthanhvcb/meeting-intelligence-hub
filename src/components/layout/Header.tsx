'use client';
import { usePathname } from 'next/navigation';
const titles: Record<string, string> = { '/dashboard': 'Multi-project Dashboard', '/transcripts': 'Upload / Parse Transcript', '/review': 'PM Review', '/actions': 'Action Tracker' };
export default function Header() { const pathname = usePathname(); return <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-5 md:px-8"><h1 className="text-lg font-bold md:text-2xl">{titles[pathname] ?? 'Meeting Intelligence Hub'}</h1><span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Prototype</span></header>; }
