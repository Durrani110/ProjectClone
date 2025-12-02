
import React, { useState } from 'react';
import { Issue, Sprint, User, IssueType, IssuePriority } from '../types';
import { TYPE_ICONS, PRIORITY_ICONS, STATUS_CONFIG } from '../constants';
import { ChevronDown, ChevronRight, Plus, MoreHorizontal, Calendar } from 'lucide-react';

interface BacklogViewProps {
  sprints: Sprint[];
  issues: Issue[]; // All issues
  users: User[];
  onIssueClick: (issue: Issue) => void;
  onCreateSprint: () => void;
}

const BacklogView: React.FC<BacklogViewProps> = ({ sprints, issues, users, onIssueClick, onCreateSprint }) => {
  const [expandedSprints, setExpandedSprints] = useState<Record<string, boolean>>({ 'backlog': true, ...Object.fromEntries(sprints.map(s => [s.id, true])) });

  const toggleSprint = (id: string) => {
    setExpandedSprints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderIssueRow = (issue: Issue) => {
    const TypeIcon = TYPE_ICONS[issue.type].icon;
    const PriorityIcon = PRIORITY_ICONS[issue.priority].icon;
    const assignee = users.find(u => u.id === issue.assigneeId);

    return (
      <div 
        key={issue.id} 
        onClick={() => onIssueClick(issue)}
        className="group flex items-center py-2 px-4 bg-white border-b border-slate-100 hover:bg-slate-50 cursor-pointer last:border-0 transition-colors"
      >
        <div className="flex items-center flex-1 min-w-0 mr-4">
           <TypeIcon className={`w-4 h-4 mr-3 flex-shrink-0 ${TYPE_ICONS[issue.type].color}`} />
           <span className="text-xs text-slate-500 font-mono w-16 flex-shrink-0">{issue.key}</span>
           <span className="text-sm text-slate-700 font-medium truncate group-hover:text-blue-600 transition-colors">
             {issue.title}
           </span>
        </div>

        <div className="flex items-center space-x-6 flex-shrink-0">
           <div className={`px-2 py-0.5 rounded text-xs font-semibold ${STATUS_CONFIG[issue.status].bg} ${STATUS_CONFIG[issue.status].color}`}>
              {STATUS_CONFIG[issue.status].label}
           </div>
           
           <PriorityIcon className={`w-4 h-4 ${PRIORITY_ICONS[issue.priority].color}`} />
           
           {assignee ? (
             <img src={assignee.avatar} className="w-6 h-6 rounded-full" title={assignee.name} />
           ) : (
             <div className="w-6 h-6 rounded-full bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">?</div>
           )}
           
           <div className="w-8 text-center text-sm font-medium bg-slate-100 rounded text-slate-600">
             {issue.storyPoints || '-'}
           </div>
           
           <button className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100">
             <MoreHorizontal className="w-4 h-4" />
           </button>
        </div>
      </div>
    );
  };

  const renderSprintGroup = (sprint: Sprint | null, sprintIssues: Issue[]) => {
    const id = sprint ? sprint.id : 'backlog';
    const isExpanded = expandedSprints[id];
    const totalPoints = sprintIssues.reduce((acc, i) => acc + (i.storyPoints || 0), 0);
    const count = sprintIssues.length;

    return (
      <div className="mb-6 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between p-3 bg-slate-100 cursor-pointer select-none" onClick={() => toggleSprint(id)}>
           <div className="flex items-center space-x-2">
              {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
              <h3 className="font-bold text-sm text-slate-800">
                {sprint ? sprint.name : 'Backlog'}
              </h3>
              <span className="text-xs text-slate-500 font-normal">
                ({count} issues)
              </span>
           </div>
           <div className="flex items-center space-x-4">
              {sprint && (
                 <div className="text-xs text-slate-500 flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {sprint.status === 'ACTIVE' ? 'Active now' : 'Planned'}
                 </div>
              )}
              {sprint?.status === 'ACTIVE' && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">ACTIVE</span>}
              <div className="flex space-x-2">
                 <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded font-bold">{totalPoints} pts</span>
                 <button className="p-1 hover:bg-slate-300 rounded"><MoreHorizontal className="w-4 h-4 text-slate-500" /></button>
              </div>
           </div>
        </div>

        {isExpanded && (
           <div className="bg-white min-h-[50px]">
              {sprintIssues.length === 0 ? (
                 <div className="p-8 text-center text-slate-400 text-sm border-dashed border-2 border-slate-100 m-2 rounded">
                    {sprint ? 'Plan a sprint by dragging issues here.' : 'Backlog is empty.'}
                 </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {sprintIssues.map(renderIssueRow)}
                </div>
              )}
              <div className="p-2 border-t border-slate-100">
                <button className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-50 w-full p-2 rounded transition-colors">
                   <Plus className="w-4 h-4 mr-2" /> Create Issue
                </button>
              </div>
           </div>
        )}
      </div>
    );
  };

  // Group issues
  const backlogIssues = issues.filter(i => !i.sprintId);
  
  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Backlog</h1>
        <button onClick={onCreateSprint} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded font-medium text-sm transition-colors">
          Create Sprint
        </button>
      </div>

      <div className="space-y-2">
        {sprints.filter(s => s.status !== 'CLOSED').map(sprint => {
          const sprintIssues = issues.filter(i => i.sprintId === sprint.id);
          return <React.Fragment key={sprint.id}>{renderSprintGroup(sprint, sprintIssues)}</React.Fragment>;
        })}
        {renderSprintGroup(null, backlogIssues)}
      </div>
    </div>
  );
};

export default BacklogView;
