export type ProjectId = 'digif' | 'alpha';
export type Project = { id: ProjectId; name: string };
export type Meeting = { id: string; projectId: ProjectId; title: string; date: string; status: 'Reviewed' | 'Pending Review' };
export type ActionItem = { id: string; projectId: ProjectId; title: string; owner: string; dueDate: string; status: 'Open' | 'Done' };
export type Decision = { id: string; projectId: ProjectId; title: string; status: 'Pending' | 'Approved' };
export type Risk = { id: string; projectId: ProjectId; title: string; status: 'Open' | 'Closed' };
