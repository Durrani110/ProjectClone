
import React, { useState } from 'react';
import { Issue, IssueStatus, IssuePriority, User } from '../types';
import { MoreHorizontal, Plus, Calendar, Paperclip, MessageSquare } from 'lucide-react';
import { STATUS_CONFIG, PRIORITY_ICONS } from '../constants';

interface KanbanBoardProps {
  tasks: Issue[];
  users: User[];
  onTaskUpdate: (task: Issue) => void;
  onTaskCreate: (status: IssueStatus) => void;
  onTaskClick: (task: Issue) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, users, onTaskUpdate, onTaskCreate, onTaskClick }) => {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const columns: { status: IssueStatus; title: string }[] = [
    { status: IssueStatus.BACKLOG, title: 'Backlog' },
    { status: IssueStatus.TODO, title: 'To Do' },
    { status: IssueStatus.IN_PROGRESS, title: 'In Progress' },
    { status: IssueStatus.IN_REVIEW, title: 'In Review' },
    { status: IssueStatus.DONE, title: 'Done' },
  ];

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, status: IssueStatus) => {
    e.preventDefault();
    if (draggedTaskId) {
      const task = tasks.find(t => t.id === draggedTaskId);
      if (task && task.status !== status) {
        onTaskUpdate({ ...task, status });
      }
      setDraggedTaskId(null);
    }
  };

  return (
    <div className="flex h-full overflow-x-auto pb-4 space-x-4">
      {columns.map((col) => {
        const columnTasks = tasks.filter((t) => t.status === col.status);
        
        return (
          <div
            key={col.status}
            className="flex-shrink-0 w-80 bg-slate-100 rounded-lg flex flex-col max-h-full"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.status)}
          >
            <div className="p-3 font-semibold text-slate-700 flex justify-between items-center border-b border-slate-200">
              <span className="flex items-center">
                {col.title}
                <span className="ml-2 px-2 py-0.5 text-xs bg-slate-200 rounded-full text-slate-600">
                  {columnTasks.length}
                </span>
              </span>
              <button 
                onClick={() => onTaskCreate(col.status)}
                className="text-slate-400 hover:text-slate-600"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {columnTasks.map((task) => {
                const assignee = users.find(u => u.id === task.assigneeId);
                return (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => onTaskClick(task)}
                    className="bg-white p-3 rounded shadow-sm border border-slate-200 cursor-move hover:shadow-md transition-shadow group"
                  >
                    <div className="flex justify-between items-start mb-2">
                       <span className={`text-xs font-semibold px-2 py-0.5 rounded ${STATUS_CONFIG[task.status].bg} ${STATUS_CONFIG[task.status].color}`}>
                         {task.type}
                       </span>
                       <button className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                         <MoreHorizontal className="h-4 w-4" />
                       </button>
                    </div>
                    
                    <h4 className="text-sm font-medium text-slate-900 mb-2 leading-tight">
                      {task.title}
                    </h4>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-2 text-xs text-slate-500">
                        {task.dueDate && (
                           <div className="flex items-center text-red-500">
                             <Calendar className="h-3 w-3 mr-1" />
                             {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}
                           </div>
                        )}
                        {task.attachments.length > 0 && (
                          <div className="flex items-center">
                            <Paperclip className="h-3 w-3 mr-1" />
                            {task.attachments.length}
                          </div>
                        )}
                         {task.comments.length > 0 && (
                          <div className="flex items-center">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            {task.comments.length}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                         <span className={`text-xs font-bold ${PRIORITY_ICONS[task.priority].color}`}>
                            {task.priority === IssuePriority.HIGHEST ? '!!!' : task.priority === IssuePriority.HIGH ? '!!' : '!'}
                         </span>
                         {assignee && (
                           <img 
                             src={assignee.avatar} 
                             alt={assignee.name} 
                             className="w-6 h-6 rounded-full border border-white"
                             title={assignee.name}
                           />
                         )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <button 
               onClick={() => onTaskCreate(col.status)}
               className="m-2 p-2 flex items-center justify-center text-sm text-slate-500 hover:bg-slate-200 rounded transition-colors dashed-border border-slate-300"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Task
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
