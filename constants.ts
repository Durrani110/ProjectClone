
import { IssueStatus, IssuePriority, IssueType, User, UserRole } from './types';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle, 
  Bookmark, 
  Zap, 
  Layout, 
  Bug 
} from 'lucide-react';

export const STATUS_CONFIG: Record<IssueStatus, { label: string; color: string; bg: string }> = {
  [IssueStatus.BACKLOG]: { label: 'Backlog', color: 'text-slate-500', bg: 'bg-slate-100' },
  [IssueStatus.TODO]: { label: 'To Do', color: 'text-slate-600', bg: 'bg-slate-200' },
  [IssueStatus.IN_PROGRESS]: { label: 'In Progress', color: 'text-blue-600', bg: 'bg-blue-100' },
  [IssueStatus.IN_REVIEW]: { label: 'In Review', color: 'text-purple-600', bg: 'bg-purple-100' },
  [IssueStatus.DONE]: { label: 'Done', color: 'text-emerald-600', bg: 'bg-emerald-100' },
};

export const PRIORITY_ICONS: Record<IssuePriority, { icon: any; color: string }> = {
  [IssuePriority.LOWEST]: { icon: Circle, color: 'text-slate-400' },
  [IssuePriority.LOW]: { icon: Circle, color: 'text-blue-400' },
  [IssuePriority.MEDIUM]: { icon: Circle, color: 'text-orange-400' },
  [IssuePriority.HIGH]: { icon: AlertCircle, color: 'text-red-500' },
  [IssuePriority.HIGHEST]: { icon: AlertCircle, color: 'text-red-700' },
};

export const TYPE_ICONS: Record<IssueType, { icon: any; color: string }> = {
  [IssueType.EPIC]: { icon: Zap, color: 'text-purple-600' },
  [IssueType.STORY]: { icon: Bookmark, color: 'text-green-600' },
  [IssueType.TASK]: { icon: Layout, color: 'text-blue-500' },
  [IssueType.BUG]: { icon: Bug, color: 'text-red-500' },
  [IssueType.SUBTASK]: { icon: Layout, color: 'text-slate-500' }, // Using Layout for subtask for now
};

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Administrator', email: 'alice@jira-clone.com', role: UserRole.ADMIN, avatar: 'https://i.pravatar.cc/150?u=a' },
  { id: 'u2', name: 'Bob Product Owner', email: 'bob@jira-clone.com', role: UserRole.PROJECT_LEAD, avatar: 'https://i.pravatar.cc/150?u=b' },
  { id: 'u3', name: 'Charlie Developer', email: 'charlie@jira-clone.com', role: UserRole.DEVELOPER, avatar: 'https://i.pravatar.cc/150?u=c' },
  { id: 'u4', name: 'Dave Designer', email: 'dave@jira-clone.com', role: UserRole.DEVELOPER, avatar: 'https://i.pravatar.cc/150?u=d' },
];
