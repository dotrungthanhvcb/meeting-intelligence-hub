import type { Meeting as BaseMeeting, ActionItem as BaseAction, Decision as BaseDecision, Risk as BaseRisk, ProjectId } from '@/types';
export type { ProjectId };
export interface Meeting extends Omit<BaseMeeting, 'status'> { status: BaseMeeting['status'] | 'Published'; summary?: string; transcriptText?: string; }
export interface ActionItem extends BaseAction { priority: 'Low' | 'Medium' | 'High'; }
export interface Decision extends BaseDecision {}
export interface RiskIssue extends BaseRisk { kind: 'Risk' | 'Issue'; }
export interface HubStore { meetings: Meeting[]; actionItems: ActionItem[]; decisions: Decision[]; risksIssues: RiskIssue[]; }
export interface AnalysisResult { summary: string; decisions: Decision[]; actionItems: ActionItem[]; risksIssues: RiskIssue[]; }
