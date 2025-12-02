
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import AuthPage from './components/AuthPage';
import { ViewState, Project, Issue, IssueStatus, User } from './types';
import { dataService } from './services/dataService';

// Views
import BoardView from './components/BoardView';
import BacklogView from './components/BacklogView';
import RoadmapView from './components/RoadmapView';
import ReportsView from './components/ReportsView';
import IssueModal from './components/IssueModal';
import CreateIssueModal from './components/CreateIssueModal';

// Icons
import { LayoutDashboard, Plus } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(dataService.getCurrentUser());

  // Default to first project for demo purposes, handles case where projects might load later in real app
  const projects = dataService.getProjects();
  const defaultProject = projects.length > 0 ? projects[0] : null;
  
  const [viewState, setViewState] = useState<ViewState>({ 
    view: 'PROJECT_BOARD', 
    projectId: defaultProject?.id 
  });
  
  // Local state for UI updates
  const [issues, setIssues] = useState<Issue[]>([]);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Initialize data on mount or user change
  useEffect(() => {
    if (user && defaultProject) {
      setIssues(dataService.getIssues(defaultProject.id));
      if (!viewState.projectId) {
        setViewState(prev => ({ ...prev, projectId: defaultProject.id }));
      }
    }
  }, [user]);

  // Handlers
  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    dataService.logout();
    setUser(null);
  };

  const refreshData = (pid: string) => {
    setIssues(dataService.getIssues(pid));
  };

  const handleUpdateIssue = (updated: Issue) => {
    dataService.updateIssue(updated);
    refreshData(updated.projectId);
    setSelectedIssue(updated);
  };

  const handleCreateIssue = (issueData: Partial<Issue>) => {
    const newIssue = dataService.createIssue(issueData);
    if (viewState.projectId === newIssue.projectId) {
      refreshData(newIssue.projectId);
    }
    setIsCreateModalOpen(false);
  };

  const handleCreateSprint = () => {
    if (viewState.projectId) {
      dataService.createSprint(viewState.projectId);
      setViewState({...viewState}); // Force re-render
    }
  };

  // Auth Guard
  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // --- Main App Logic ---

  const renderContent = () => {
    const project = viewState.projectId ? dataService.getProject(viewState.projectId) : null;
    
    // Dashboard or Project List Logic could go here
    if (viewState.view === 'DASHBOARD') {
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-6 text-slate-900">Your Work</h1>
            <p className="text-slate-500 mb-8">Welcome back, {user.name}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm col-span-2">
                <h3 className="font-bold mb-4 text-slate-800">Recent Projects</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dataService.getProjects().map(p => (
                    <div key={p.id} onClick={() => setViewState({ view: 'PROJECT_BOARD', projectId: p.id })} className="cursor-pointer p-4 border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group">
                       <div className="flex items-center mb-2">
                          <span className="text-2xl mr-2">{p.icon}</span>
                          <span className="font-bold text-slate-800 group-hover:text-blue-700">{p.name}</span>
                       </div>
                       <p className="text-sm text-slate-500">{p.key} • {p.type}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }

    if (!project) return <div>Project Not Found</div>;

    const projectIssues = project ? issues.filter(i => i.projectId === project.id) : [];
    const sprints = project ? dataService.getSprints(project.id) : [];
    const epics = project ? dataService.getEpics(project.id) : [];
    const users = dataService.getUsers();

    switch (viewState.view) {
      case 'PROJECT_BOARD':
        // Filter for active sprint only for Scrum, or all for Kanban
        const activeSprint = dataService.getActiveSprint(project.id);
        const boardIssues = project.type === 'SCRUM' 
          ? projectIssues.filter(i => i.sprintId === activeSprint?.id) 
          : projectIssues;

        return (
          <BoardView 
            issues={boardIssues}
            users={users}
            onIssueClick={setSelectedIssue}
            onUpdateStatus={(issue, status) => handleUpdateIssue({...issue, status})}
          />
        );

      case 'PROJECT_BACKLOG':
        return (
          <BacklogView 
            sprints={sprints}
            issues={projectIssues}
            users={users}
            onIssueClick={setSelectedIssue}
            onCreateSprint={handleCreateSprint}
          />
        );

      case 'PROJECT_ROADMAP':
        return <RoadmapView epics={epics} />;

      case 'PROJECT_REPORTS':
        return <ReportsView project={project} />;

      default:
        return <div className="p-10 text-center">View Not Implemented</div>;
    }
  };

  return (
    <Layout 
      viewState={viewState} 
      onNavigate={setViewState}
      onCreateClick={() => setIsCreateModalOpen(true)}
      onLogout={handleLogout}
    >
      {renderContent()}
      
      {selectedIssue && (
        <IssueModal 
          issue={selectedIssue}
          users={dataService.getUsers()}
          onClose={() => setSelectedIssue(null)}
          onUpdate={handleUpdateIssue}
        />
      )}

      {isCreateModalOpen && (
        <CreateIssueModal
          projects={dataService.getProjects()}
          users={dataService.getUsers()}
          defaultProjectId={viewState.projectId}
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateIssue}
        />
      )}
    </Layout>
  );
};

export default App;
