import type { Project, Meeting, Transcript, ActionItem, Decision, Risk, ProjectId } from '@/types';

// Fictional fixtures only: no actual people, customer data, or internal transcripts.
export const projects: Project[] = [
  { id: 'digif', name: 'DigiF-Mock', description: 'Fictional digital workflow prototype', status: 'Active' },
  { id: 'alpha', name: 'Demo-Alpha', description: 'Fictional API demonstration project', status: 'Active' },
];

export const meetings: Meeting[] = [
  { id: 'M-01', projectId: 'digif', title: 'Sprint planning', date: '2026-12-10', status: 'Reviewed', transcriptId: 'T-01', participants: ['Alex Sample', 'Taylor Sample'] },
  { id: 'M-02', projectId: 'alpha', title: 'API design workshop', date: '2026-12-12', status: 'Pending Review', transcriptId: 'T-02', participants: ['Jamie Sample', 'Morgan Sample'] },
  { id: 'M-03', projectId: 'digif', title: 'Release readiness', date: '2026-12-15', status: 'Pending Review', transcriptId: 'T-03', participants: ['Alex Sample', 'Casey Sample'] },
];

export const transcripts: Transcript[] = [
  { id: 'T-01', projectId: 'digif', meetingId: 'M-01', language: 'en', source: 'mock', segments: [
    { id: 'S-01', speaker: 'Alex Sample', timestamp: '00:01:10', text: 'Let us finish the demonstration checklist by December 24.' },
    { id: 'S-02', speaker: 'Taylor Sample', timestamp: '00:03:20', text: 'The test cases have been reviewed and can be marked complete.' },
  ] },
  { id: 'T-02', projectId: 'alpha', meetingId: 'M-02', language: 'en', source: 'mock', segments: [
    { id: 'S-01', speaker: 'Jamie Sample', timestamp: '00:02:05', text: 'I will confirm the API contract by December 26.' },
    { id: 'S-02', speaker: 'Morgan Sample', timestamp: '00:04:30', text: 'We agreed to use a versioned API path for this demo.' },
    { id: 'S-03', speaker: 'Jamie Sample', timestamp: '00:06:00', text: 'Mock API response time might delay the demonstration.' },
  ] },
  { id: 'T-03', projectId: 'digif', meetingId: 'M-03', language: 'en', source: 'mock', segments: [
    { id: 'S-01', speaker: 'Casey Sample', timestamp: '00:01:40', text: 'The rollout checklist still needs approval.' },
    { id: 'S-02', speaker: 'Alex Sample', timestamp: '00:05:15', text: 'There is a gap in test coverage that we should track as an open risk.' },
  ] },
];

export const actions: ActionItem[] = [
  { id: 'A-01', projectId: 'digif', meetingId: 'M-01', title: 'Prepare demo checklist', owner: 'Alex Sample', dueDate: '2026-12-24', status: 'Open', reviewStatus: 'Approved', source: { transcriptId: 'T-01', segmentId: 'S-01', quote: 'Let us finish the demonstration checklist by December 24.' } },
  { id: 'A-02', projectId: 'alpha', meetingId: 'M-02', title: 'Confirm API contract', owner: 'Jamie Sample', dueDate: '2026-12-26', status: 'Open', reviewStatus: 'Pending', source: { transcriptId: 'T-02', segmentId: 'S-01', quote: 'I will confirm the API contract by December 26.' } },
  { id: 'A-03', projectId: 'digif', meetingId: 'M-01', title: 'Review test cases', owner: 'Taylor Sample', dueDate: '2026-12-18', status: 'Done', reviewStatus: 'Approved', source: { transcriptId: 'T-01', segmentId: 'S-02', quote: 'The test cases have been reviewed and can be marked complete.' } },
];
export const decisions: Decision[] = [
  { id: 'D-01', projectId: 'digif', meetingId: 'M-03', title: 'Approve rollout checklist', status: 'Pending', rationale: 'Approval is still required before the fictional release.', source: { transcriptId: 'T-03', segmentId: 'S-01', quote: 'The rollout checklist still needs approval.' } },
  { id: 'D-02', projectId: 'alpha', meetingId: 'M-02', title: 'Use versioned API paths', status: 'Approved', rationale: 'Keep demo endpoints explicit.', source: { transcriptId: 'T-02', segmentId: 'S-02', quote: 'We agreed to use a versioned API path for this demo.' } },
];
export const risks: Risk[] = [
  { id: 'R-01', projectId: 'alpha', meetingId: 'M-02', title: 'Mock API latency may affect demo', status: 'Open', severity: 'Medium', reviewStatus: 'Pending', source: { transcriptId: 'T-02', segmentId: 'S-03', quote: 'Mock API response time might delay the demonstration.' } },
  { id: 'R-02', projectId: 'digif', meetingId: 'M-03', title: 'Test coverage gap', status: 'Open', severity: 'High', reviewStatus: 'Pending', source: { transcriptId: 'T-03', segmentId: 'S-02', quote: 'There is a gap in test coverage that we should track as an open risk.' } },
];

/** Resolve linked mock records without introducing persistence or APIs. */
export function getProjectMeetings(projectId: ProjectId): Meeting[] { return meetings.filter(m => m.projectId === projectId); }
export function getMeetingTranscript(meetingId: string): Transcript | undefined { return transcripts.find(t => t.meetingId === meetingId); }
export function getMeetingArtifacts(meetingId: string) { return { decisions: decisions.filter(d => d.meetingId === meetingId), actions: actions.filter(a => a.meetingId === meetingId), risks: risks.filter(r => r.meetingId === meetingId) }; }
