
import React from 'react';
import { Issue, IssueStatus, IssuePriority, User } from '../types';
import { STATUS_CONFIG, PRIORITY_ICONS, TYPE_ICONS } from '../constants';
import { MoreHorizontal, Plus } from 'lucide-react';

interface BoardViewProps {
  issues: Issue[];
  users: User[];
  onIssueClick: (issue: Issue) => void;
  onUpdateStatus: (issue: Issue, status: IssueStatus) => void;
}

const BoardView: React.FC<BoardViewProps> = ({ issues, users, onIssueClick, onUpdateStatus }) => {
  const columns: IssueStatus[] = [
    IssueStatus.TODO,
    IssueStatus.IN_PROGRESS,
    IssueStatus.IN_REVIEW,
    IssueStatus.DONE
  ];

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('issueId', id);
  };

  const handleDrop = (e: React.DragEvent, status: IssueStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('issueId');
    const issue = issues.find(i => i.id === id);
    if (issue && issue.status !== status) {
      onUpdateStatus(issue, status);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Sprint Board</h2>
        <div className="flex -space-x-2">
           {users.map(u => (
             <img key={u.id} src={u.avatar} className="w-8 h-8 rounded-full border-2 border-white" title={u.name} />
           ))}
           <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-500 border-2 border-white font-bold ml-2">
             +
           </button>
        </div>
      </div>
      
      <div className="flex-1 flex space-x-4 overflow-x-auto pb-4">
        {columns.map(status => {
          const colIssues = issues.filter(i => i.status === status);
          const config = STATUS_CONFIG[status];
          
          return (
            <div 
              key={status}
              className="flex-shrink-0 w-80 bg-slate-50/50 rounded-xl flex flex-col h-full border border-slate-200"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, status)}
            >
              <div className="p-4 flex justify-between items-center sticky top-0 bg-slate-50/50 backdrop-blur-sm rounded-t-xl z-10">
                <div className="flex items-center space-x-2">
                   <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${config.bg} ${config.color}`}>
                     {config.label}
                   </span>
                   <span className="text-xs text-slate-400 font-semibold">{colIssues.length}</span>
                </div>
                <div className="flex space-x-1">
                   <button className="p-1 hover:bg-slate-200 rounded text-slate-400"><Plus className="w-4 h-4" /></button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-2 space-y-3">
                 {colIssues.map(issue => {
                    const TypeIcon = TYPE_ICONS[issue.type].icon;
                    const PriorityIcon = PRIORITY_ICONS[issue.priority].icon;
                    const assignee = users.find(u => u.id === issue.assigneeId);
                    
                    return (
                      <div 
                        key={issue.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, issue.id)}
                        onClick={() => onIssueClick(issue)}
                        className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 cursor-move hover:shadow-md hover:border-blue-300 transition-all group"
                      >
                         <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-medium text-slate-800 leading-tight line-clamp-2 hover:text-blue-600">
                               {issue.title}
                            </span>
                         </div>
                         
                         <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center space-x-2">
                               <TypeIcon className={`w-3.5 h-3.5 ${TYPE_ICONS[issue.type].color}`} />
                               <PriorityIcon className={`w-3.5 h-3.5 ${PRIORITY_ICONS[issue.priority].color}`} />
                               <span className="text-xs text-slate-400 font-mono">{issue.key}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              {issue.storyPoints && (
                                <span className="bg-slate-100 text-slate-600 text-xs px-1.5 py-0.5 rounded font-medium">
                                  {issue.storyPoints}
                                </span>
                              )}
                              {assignee ? (
                                <img src={assignee.avatar} className="w-6 h-6 rounded-full" />
                              ) : (
                                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-slate-400">?</div>
                              )}
                            </div>
                         </div>
                      </div>
                    )
                 })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default BoardView;
