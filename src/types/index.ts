export type ProjectId = 'digif-mock' | 'demo-alpha';
export type Project = { id: ProjectId; name: string };
export type Meeting = { id: string; projectId: ProjectId; title: string; date: string; status: string };
export type ActionItem = { id: string; projectId: ProjectId; title: string; owner: string; dueDate: string; status: 'Open' | 'Done' };
export type ReviewItem = { id: string; projectId: ProjectId; title: string; status: string };
