'use client';
import { usePathname } from 'next/navigation';
const titles: Record<string, string> = { '/dashboard': 'Portfolio Dashboard', '/transcripts': 'Upload / Parse Transcript', '/review': 'PM Review', '/actions': 'Action Tracker' };
export default function Header() { const path = usePathname(); return <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-5 md:px-8"><h1 className="text-xl font-bold">{titles[path] ?? 'Meeting Intelligence Hub'}</h1><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Prototype · Mock data only</span></header>; }
