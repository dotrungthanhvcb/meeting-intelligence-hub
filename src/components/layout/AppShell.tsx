'use client';
import { createContext, useContext, useState } from 'react';
import type { ProjectId } from '@/types';
import Sidebar from './Sidebar';
import Header from './Header';
type ProjectSelection = ProjectId | 'all';
const ProjectContext = createContext<{ project: ProjectSelection; setProject: (value: ProjectSelection) => void }>({ project: 'all', setProject: () => {} });
export function useProject() { return useContext(ProjectContext); }
export default function AppShell({ children }: { children: React.ReactNode }) { const [project, setProject] = useState<ProjectSelection>('all'); return <ProjectContext.Provider value={{ project, setProject }}><div className="min-h-screen bg-[#F5F7F6] md:flex"><Sidebar /><div className="min-w-0 flex-1"><Header /><main className="mx-auto max-w-7xl p-5 md:p-8">{children}</main></div></div></ProjectContext.Provider>; }
