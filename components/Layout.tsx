
import React from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, 
  KanbanSquare, 
  Map, 
  BarChart2, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  ListTodo, 
  Layers,
  ChevronDown
} from 'lucide-react';
import { dataService } from '../services/dataService';

interface LayoutProps {
  children: React.ReactNode;
  viewState: ViewState;
  onNavigate: (view: ViewState) => void;
  onCreateClick: () => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, viewState, onNavigate, onCreateClick, onLogout }) => {
  const currentUser = dataService.getCurrentUser();
  const currentProject = viewState.projectId ? dataService.getProject(viewState.projectId) : null;

  if (!currentUser) return null; // Should not happen if guarded

  const NavItem = ({ view, icon: Icon, label }: { view: string, icon: any, label: string }) => (
    <button
      onClick={() => onNavigate({ ...viewState, view: view as any })}
      className={`flex items-center w-full px-3 py-2 rounded-md transition-colors text-sm font-medium ${
        viewState.view === view 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon className={`w-4 h-4 mr-3 ${viewState.view === view ? 'text-blue-600' : 'text-slate-400'}`} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col fixed h-full z-20">
        <div className="p-4 h-16 flex items-center border-b border-slate-200">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center mr-3">
             <Layers className="text-white h-5 w-5" />
          </div>
          <span className="font-bold text-slate-800 text-lg tracking-tight">Nexus PM</span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {/* Main Nav */}
          <div className="space-y-1">
             <NavItem view="DASHBOARD" icon={LayoutDashboard} label="Dashboard" />
          </div>

          {/* Project Context Nav */}
          {currentProject && (
            <div>
              <div className="px-3 mb-2 flex items-center justify-between group cursor-pointer">
                <div className="flex items-center">
                   <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                     {currentProject.name}
                   </span>
                </div>
                <Settings className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100" />
              </div>
              <div className="space-y-1">
                {currentProject.type === 'SCRUM' && (
                  <NavItem view="PROJECT_BACKLOG" icon={ListTodo} label="Backlog" />
                )}
                <NavItem view="PROJECT_BOARD" icon={KanbanSquare} label="Board" />
                <NavItem view="PROJECT_ROADMAP" icon={Map} label="Roadmap" />
                <NavItem view="PROJECT_REPORTS" icon={BarChart2} label="Reports" />
              </div>
            </div>
          )}
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-full bg-slate-200" />
              <div className="ml-3">
                <p className="text-sm font-medium text-slate-700 truncate w-24">{currentUser.name}</p>
                <button onClick={onLogout} className="text-xs text-slate-500 hover:text-slate-800 flex items-center">
                  Log out
                </button>
              </div>
            </div>
            <button onClick={onLogout} className="text-slate-400 hover:text-slate-600">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex-1 flex max-w-xl">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Search issues, projects, or people..."
                className="block w-full pl-10 pr-3 py-1.5 border border-slate-300 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <button 
                onClick={onCreateClick}
                className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-blue-700 transition"
             >
                Create
             </button>
             <button className="text-slate-500 hover:text-slate-700">
               <Bell className="h-5 w-5" />
             </button>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto bg-white p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
