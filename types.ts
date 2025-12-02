
export enum UserRole {
  ADMIN = 'ADMIN',
  PROJECT_LEAD = 'PROJECT_LEAD',
  DEVELOPER = 'DEVELOPER',
  VIEWER = 'VIEWER',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export enum ProjectType {
  SCRUM = 'SCRUM',
  KANBAN = 'KANBAN',
  BUG_TRACKING = 'BUG_TRACKING',
}

export interface Project {
  id: string;
  key: string; // e.g., "NEX"
  name: string;
  description: string;
  type: ProjectType;
  leadId: string;
  members: string[]; // User IDs
  icon: string;
}

export enum IssueType {
  EPIC = 'EPIC',
  STORY = 'STORY',
  TASK = 'TASK',
  BUG = 'BUG',
  SUBTASK = 'SUBTASK',
}

export enum IssueStatus {
  BACKLOG = 'BACKLOG',
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  IN_REVIEW = 'IN_REVIEW',
  DONE = 'DONE',
}

export enum IssuePriority {
  LOWEST = 'LOWEST',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  HIGHEST = 'HIGHEST',
}

export interface Comment {
  id: string;
  content: string; // Markdown supported
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Attachment {
  id: string;
  filename: string;
  url: string;
  size: number;
  type: string;
  uploadedBy: string;
  createdAt: string;
}

export interface Worklog {
  id: string;
  authorId: string;
  timeSpentSeconds: number;
  startedAt: string;
  description?: string;
}

export interface Issue {
  id: string;
  key: string; // e.g., "NEX-12"
  projectId: string;
  title: string;
  description: string;
  type: IssueType;
  status: IssueStatus;
  priority: IssuePriority;
  
  // Relationships
  assigneeId?: string;
  reporterId: string;
  sprintId?: string | null; // Null if in backlog
  epicId?: string; // If belongs to an epic
  parentId?: string; // For subtasks
  
  // Estimation & Time
  storyPoints?: number;
  originalEstimateSeconds?: number;
  remainingEstimateSeconds?: number;
  timeSpentSeconds?: number; // Calculated from worklogs usually, but kept simple here
  
  // Metadata
  labels: string[];
  attachments: Attachment[];
  comments: Comment[];
  worklogs: Worklog[];
  
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
}

export interface Sprint {
  id: string;
  projectId: string;
  name: string;
  goal?: string;
  startDate?: string;
  endDate?: string;
  status: 'FUTURE' | 'ACTIVE' | 'CLOSED';
  completedAt?: string;
}

export interface Epic extends Issue {
  type: IssueType.EPIC;
  startDate?: string;
  endDate?: string;
  color: string; // Hex color for roadmap
}

export interface Version {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  startDate?: string;
  releaseDate?: string;
  isReleased: boolean;
}

// Navigation / View State
export type ViewType = 
  | 'DASHBOARD' 
  | 'PROJECT_BACKLOG' 
  | 'PROJECT_BOARD' 
  | 'PROJECT_ROADMAP' 
  | 'PROJECT_REPORTS' 
  | 'PROJECT_SETTINGS'
  | 'PROJECT_ISSUES';

export interface ViewState {
  view: ViewType;
  projectId?: string;
  issueId?: string; // For opening modal directly
}
