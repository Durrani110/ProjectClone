
import { 
  Project, Issue, Sprint, User, IssueStatus, IssueType, IssuePriority, ProjectType, 
  Version, UserRole, Epic 
} from '../types';
import { MOCK_USERS } from '../constants';
import { addDays, subDays, formatISO } from 'date-fns';

// --- Helpers ---
const now = new Date();
const daysAgo = (d: number) => formatISO(subDays(now, d));
const daysAhead = (d: number) => formatISO(addDays(now, d));

// --- Initial Data ---

const PROJECTS: Project[] = [
  {
    id: 'p1',
    key: 'NEX',
    name: 'Nexus Platform V2',
    description: 'Next-gen project management solution migration.',
    type: ProjectType.SCRUM,
    leadId: 'u2',
    members: ['u1', 'u2', 'u3', 'u4'],
    icon: '🚀'
  },
  {
    id: 'p2',
    key: 'MKT',
    name: 'Marketing Website',
    description: 'Public facing website refresh 2024.',
    type: ProjectType.KANBAN,
    leadId: 'u2',
    members: ['u2', 'u4'],
    icon: '🌍'
  }
];

const SPRINTS: Sprint[] = [
  {
    id: 's1', projectId: 'p1', name: 'Sprint 23: Core Features', status: 'CLOSED',
    startDate: daysAgo(20), endDate: daysAgo(6), completedAt: daysAgo(6)
  },
  {
    id: 's2', projectId: 'p1', name: 'Sprint 24: Integrations', status: 'ACTIVE',
    startDate: daysAgo(5), endDate: daysAhead(9), goal: 'Complete Stripe & Slack integration'
  },
  {
    id: 's3', projectId: 'p1', name: 'Sprint 25: Mobile App', status: 'FUTURE',
  }
];

const EPICS: Epic[] = [
  {
    id: 'e1', key: 'NEX-1', projectId: 'p1', title: 'User Authentication System', description: 'Overhaul auth',
    type: IssueType.EPIC, status: IssueStatus.IN_PROGRESS, priority: IssuePriority.HIGH,
    reporterId: 'u2', labels: ['security'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(30), updatedAt: daysAgo(10), startDate: daysAgo(30), endDate: daysAhead(10),
    storyPoints: 0, originalEstimateSeconds: 0, remainingEstimateSeconds: 0,
    color: '#8b5cf6'
  },
  {
    id: 'e2', key: 'NEX-2', projectId: 'p1', title: 'Payment Gateway', description: 'Stripe integration',
    type: IssueType.EPIC, status: IssueStatus.TODO, priority: IssuePriority.HIGHEST,
    reporterId: 'u2', labels: ['payments'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(25), updatedAt: daysAgo(25), startDate: daysAhead(5), endDate: daysAhead(30),
    storyPoints: 0, originalEstimateSeconds: 0, remainingEstimateSeconds: 0,
    color: '#3b82f6'
  }
];

// Helper to generate issues
const generateIssues = (): Issue[] => {
  const issues: Issue[] = [...EPICS];
  
  // Sprint 1 (Closed) Issues
  issues.push({
    id: 'i1', key: 'NEX-3', projectId: 'p1', title: 'Setup OAuth2 Providers', description: 'Google and GitHub',
    type: IssueType.STORY, status: IssueStatus.DONE, priority: IssuePriority.HIGH,
    reporterId: 'u2', assigneeId: 'u3', sprintId: 's1', epicId: 'e1',
    storyPoints: 5, labels: ['backend'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(20), updatedAt: daysAgo(7)
  });
  issues.push({
    id: 'i2', key: 'NEX-4', projectId: 'p1', title: 'Login Page UI', description: 'Responsive layout',
    type: IssueType.TASK, status: IssueStatus.DONE, priority: IssuePriority.MEDIUM,
    reporterId: 'u2', assigneeId: 'u4', sprintId: 's1', epicId: 'e1',
    storyPoints: 3, labels: ['frontend'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(19), updatedAt: daysAgo(8)
  });

  // Sprint 2 (Active) Issues
  issues.push({
    id: 'i3', key: 'NEX-5', projectId: 'p1', title: 'API Gateway Config', description: 'Rate limiting setup',
    type: IssueType.TASK, status: IssueStatus.IN_PROGRESS, priority: IssuePriority.HIGH,
    reporterId: 'u2', assigneeId: 'u3', sprintId: 's2', epicId: 'e2',
    storyPoints: 8, labels: ['devops'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(10), updatedAt: daysAgo(1)
  });
  issues.push({
    id: 'i4', key: 'NEX-6', projectId: 'p1', title: 'Checkout Flow Design', description: 'Figma mockups',
    type: IssueType.STORY, status: IssueStatus.IN_REVIEW, priority: IssuePriority.MEDIUM,
    reporterId: 'u2', assigneeId: 'u4', sprintId: 's2', epicId: 'e2',
    storyPoints: 5, labels: ['design'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(8), updatedAt: daysAgo(2)
  });
  issues.push({
    id: 'i5', key: 'NEX-7', projectId: 'p1', title: 'Fix: Payment Callback', description: 'Webhook 404 error',
    type: IssueType.BUG, status: IssueStatus.TODO, priority: IssuePriority.HIGHEST,
    reporterId: 'u3', assigneeId: 'u3', sprintId: 's2', epicId: 'e2',
    storyPoints: 2, labels: ['bug'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(1), updatedAt: daysAgo(1)
  });

  // Backlog
  issues.push({
    id: 'i6', key: 'NEX-8', projectId: 'p1', title: 'Mobile App Setup', description: 'React Native init',
    type: IssueType.STORY, status: IssueStatus.BACKLOG, priority: IssuePriority.MEDIUM,
    reporterId: 'u2', sprintId: 's3', epicId: undefined,
    storyPoints: 8, labels: ['mobile'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(5), updatedAt: daysAgo(5)
  });
  issues.push({
    id: 'i7', key: 'NEX-9', projectId: 'p1', title: 'Dark Mode Support', description: 'Global theme switch',
    type: IssueType.STORY, status: IssueStatus.BACKLOG, priority: IssuePriority.LOW,
    reporterId: 'u2', sprintId: null, epicId: undefined,
    storyPoints: 3, labels: ['ui'], attachments: [], comments: [], worklogs: [],
    createdAt: daysAgo(2), updatedAt: daysAgo(2)
  });

  return issues;
};

// --- Mock Credentials (email -> password) ---
const MOCK_CREDENTIALS: Record<string, string> = {
  'alice@jira-clone.com': 'password',
  'bob@jira-clone.com': 'password',
  'charlie@jira-clone.com': 'password',
  'dave@jira-clone.com': 'password',
};

class DataService {
  private projects = PROJECTS;
  private sprints = SPRINTS;
  private issues = generateIssues();
  private users = MOCK_USERS;
  private currentUser: User | null = null;
  private credentials = MOCK_CREDENTIALS;

  constructor() {
    this.restoreSession();
  }

  // --- Auth & Session ---

  restoreSession() {
    const storedId = localStorage.getItem('nexus_user_id');
    if (storedId) {
      const user = this.users.find(u => u.id === storedId);
      if (user) {
        this.currentUser = user;
      }
    }
  }

  login(email: string, password: string): User {
    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    // Check against mock credentials or a default for new users
    const validPassword = this.credentials[email.toLowerCase()] || 'password';
    
    if (!user || password !== validPassword) {
      throw new Error('Invalid email or password');
    }

    this.currentUser = user;
    localStorage.setItem('nexus_user_id', user.id);
    return user;
  }

  signup(name: string, email: string, password: string): User {
    if (this.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      role: UserRole.VIEWER, // Default role
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
    };

    this.users.push(newUser);
    this.credentials[email.toLowerCase()] = password;
    
    this.currentUser = newUser;
    localStorage.setItem('nexus_user_id', newUser.id);
    return newUser;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('nexus_user_id');
  }

  getCurrentUser() { return this.currentUser; }
  getUsers() { return this.users; }

  // --- Data Access ---

  // Projects
  getProjects() { return this.projects; }
  getProject(id: string) { return this.projects.find(p => p.id === id); }

  // Sprints
  getSprints(projectId: string) { return this.sprints.filter(s => s.projectId === projectId); }
  getActiveSprint(projectId: string) { return this.sprints.find(s => s.projectId === projectId && s.status === 'ACTIVE'); }
  
  createSprint(projectId: string) {
    const newSprint: Sprint = {
      id: `s${Date.now()}`,
      projectId,
      name: `Sprint ${this.sprints.filter(s => s.projectId === projectId).length + 1}`,
      status: 'FUTURE'
    };
    this.sprints.push(newSprint);
    return newSprint;
  }

  // Issues
  getIssues(projectId: string) { 
    return this.issues.filter(i => i.projectId === projectId).sort((a,b) => b.id.localeCompare(a.id)); 
  }
  
  getEpics(projectId: string) {
    return this.issues.filter(i => i.projectId === projectId && i.type === IssueType.EPIC);
  }

  getIssuesForSprint(sprintId: string | null) {
    return this.issues.filter(i => i.sprintId === sprintId && i.type !== IssueType.EPIC);
  }

  getBacklogIssues(projectId: string) {
    return this.issues.filter(i => i.projectId === projectId && i.sprintId === null && i.type !== IssueType.EPIC);
  }

  createIssue(issue: Partial<Issue>) {
    if (!this.currentUser) throw new Error("Must be logged in");

    const project = this.getProject(issue.projectId!);
    const count = this.issues.filter(i => i.projectId === issue.projectId).length + 1;
    const newIssue: Issue = {
      id: `i${Date.now()}`,
      key: `${project?.key}-${count}`,
      title: issue.title || 'Untitled',
      description: issue.description || '',
      type: issue.type || IssueType.TASK,
      status: issue.status || IssueStatus.BACKLOG,
      priority: issue.priority || IssuePriority.MEDIUM,
      reporterId: this.currentUser.id,
      labels: [],
      attachments: [],
      comments: [],
      worklogs: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...issue
    } as Issue;
    
    this.issues.push(newIssue);
    return newIssue;
  }

  updateIssue(issue: Issue) {
    this.issues = this.issues.map(i => i.id === issue.id ? issue : i);
    return issue;
  }

  deleteIssue(id: string) {
    this.issues = this.issues.filter(i => i.id !== id);
  }

  // Reporting Data
  getVelocityData(projectId: string) {
    const sprints = this.getSprints(projectId).filter(s => s.status === 'CLOSED' || s.status === 'ACTIVE');
    return sprints.map(s => {
      const sprintIssues = this.issues.filter(i => i.sprintId === s.id);
      const completed = sprintIssues.filter(i => i.status === IssueStatus.DONE).reduce((acc, i) => acc + (i.storyPoints || 0), 0);
      const committed = sprintIssues.reduce((acc, i) => acc + (i.storyPoints || 0), 0);
      return { name: s.name, committed, completed };
    });
  }
}

export const dataService = new DataService();
