'use client';
import { createContext, useContext, useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
const ProjectContext = createContext('all');
export const useSelectedProject = () => useContext(ProjectContext);
export default function AppShell({ children }: { children: React.ReactNode }) { const [project, setProject] = useState('all'); return <ProjectContext.Provider value={project}><div className="min-h-screen bg-slate-50 text-slate-900 md:flex"><Sidebar project={project} onChange={setProject} /><div className="min-w-0 flex-1"><Header /><main className="mx-auto max-w-7xl p-5 md:p-8">{children}</main></div></div></ProjectContext.Provider>; }
