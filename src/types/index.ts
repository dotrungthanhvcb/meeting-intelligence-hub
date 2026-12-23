/** All records in the MVP are fictional. IDs are stable references, not database keys. */
export type ProjectId = 'digif' | 'alpha';
export type MeetingId = string;
export type TranscriptId = string;
export type ReviewStatus = 'Pending' | 'Approved' | 'Rejected';
export type SourceReference = { transcriptId: TranscriptId; segmentId: string; quote: string };

export interface Project {
  id: ProjectId;
  name: string;
  description: string;
  status: 'Active' | 'On Hold' | 'Completed';
}
export interface Meeting {
  id: MeetingId;
  projectId: ProjectId;
  title: string;
  date: string; // YYYY-MM-DD
  status: 'Reviewed' | 'Pending Review';
  transcriptId: TranscriptId;
  participants: string[]; // Fictional display names only
}
export interface TranscriptSegment {
  id: string;
  speaker: string;
  timestamp: string; // HH:MM:SS within recording
  text: string;
}
export interface Transcript {
  id: TranscriptId;
  projectId: ProjectId;
  meetingId: MeetingId;
  language: 'en' | 'vi';
  source: 'mock';
  segments: TranscriptSegment[];
}
export interface Decision {
  id: string;
  projectId: ProjectId;
  meetingId: MeetingId;
  title: string;
  status: ReviewStatus;
  rationale: string;
  source: SourceReference;
}
export interface ActionItem {
  id: string;
  projectId: ProjectId;
  meetingId: MeetingId;
  title: string;
  owner: string;
  dueDate: string; // YYYY-MM-DD
  status: 'Open' | 'Done';
  reviewStatus: ReviewStatus;
  source: SourceReference;
}
export interface Risk {
  id: string;
  projectId: ProjectId;
  meetingId: MeetingId;
  title: string;
  status: 'Open' | 'Closed';
  severity: 'Low' | 'Medium' | 'High';
  reviewStatus: ReviewStatus;
  source: SourceReference;
}
