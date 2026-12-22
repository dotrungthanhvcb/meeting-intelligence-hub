'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { projects } from '@/data/mockData';
import { useProject } from './AppShell';
import type { ProjectId } from '@/types';
const links = [{ href: '/dashboard', label: 'Dashboard' }, { href: '/transcripts', label: 'Upload / Parse' }, { href: '/review', label: 'PM Review' }, { href: '/actions', label: 'Action Tracker' }];
export default function Sidebar() { const pathname = usePathname(); const { project, setProject } = useProject(); return <aside className="w-full shrink-0 bg-slate-900 p-5 text-white md:min-h-screen md:w-64"><div className="mb-6 text-xl font-bold">Meeting Intelligence Hub</div><label htmlFor="project" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-300">Project</label><select id="project" value={project} onChange={e => setProject(e.target.value as ProjectId | 'all')} className="mb-7 w-full rounded-lg border border-slate-600 bg-slate-800 p-2 text-sm"><option value="all">All Projects</option>{projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select><nav aria-label="Main navigation" className="grid grid-cols-2 gap-2 md:grid-cols-1">{links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} className={`rounded-lg px-3 py-2 text-sm ${pathname === link.href ? 'bg-blue-600 text-white' : 'text-slate-200 hover:bg-slate-700'}`}>{link.label}</Link>)}</nav></aside>; }
