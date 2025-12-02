
import React, { useState } from 'react';
import { Issue, IssueStatus, IssuePriority, User, IssueType } from '../types';
import { STATUS_CONFIG, PRIORITY_ICONS, TYPE_ICONS } from '../constants';
import { X, Send, Paperclip, ChevronDown } from 'lucide-react';

interface IssueModalProps {
  issue: Issue;
  users: User[];
  onClose: () => void;
  onUpdate: (issue: Issue) => void;
}

const IssueModal: React.FC<IssueModalProps> = ({ issue, users, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'COMMENTS' | 'HISTORY'>('DETAILS');
  const [commentText, setCommentText] = useState('');

  const TypeIcon = TYPE_ICONS[issue.type].icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
           <div className="flex items-center space-x-3">
              <span className="text-sm font-mono text-slate-500">{issue.key}</span>
              <div className="h-4 w-px bg-slate-200"></div>
              <TypeIcon className={`w-4 h-4 ${TYPE_ICONS[issue.type].color}`} />
           </div>
           <div className="flex items-center space-x-4">
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1 rounded transition-colors">
                <X className="w-6 h-6" />
              </button>
           </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 flex overflow-hidden">
           {/* Left: Main Content */}
           <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
              <input 
                 className="text-2xl font-bold text-slate-900 w-full bg-transparent border-none focus:ring-0 p-0 placeholder-slate-300 mb-6"
                 value={issue.title}
                 onChange={(e) => onUpdate({...issue, title: e.target.value})}
              />

              <div className="mb-6">
                 <h3 className="text-sm font-bold text-slate-900 mb-2">Description</h3>
                 <textarea 
                    className="w-full min-h-[150px] p-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Add a description..."
                    value={issue.description || ''}
                    onChange={(e) => onUpdate({...issue, description: e.target.value})}
                 />
              </div>

              {/* Attachments Section */}
              <div className="mb-6">
                 <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-bold text-slate-900">Attachments</h3>
                    <button className="text-xs text-blue-600 hover:underline flex items-center">
                       <Paperclip className="w-3 h-3 mr-1" /> Add
                    </button>
                 </div>
                 {issue.attachments.length === 0 ? (
                    <div className="p-4 border-2 border-dashed border-slate-100 rounded-lg text-center text-xs text-slate-400">
                       No attachments yet. Drop files to upload.
                    </div>
                 ) : (
                    <div className="grid grid-cols-2 gap-2">
                       {/* Attachments list would go here */}
                    </div>
                 )}
              </div>

              {/* Tabs for Activity */}
              <div className="mt-8">
                 <div className="border-b border-slate-200 flex space-x-6 mb-4">
                    {['DETAILS', 'COMMENTS', 'HISTORY'].map((tab) => (
                       <button 
                         key={tab}
                         onClick={() => setActiveTab(tab as any)}
                         className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                       >
                         {tab.charAt(0) + tab.slice(1).toLowerCase()}
                       </button>
                    ))}
                 </div>
                 
                 {activeTab === 'COMMENTS' && (
                    <div className="space-y-4">
                       <div className="flex space-x-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">Me</div>
                          <div className="flex-1">
                             <div className="relative">
                                <textarea 
                                  className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 pr-10"
                                  placeholder="Write a comment..."
                                  rows={2}
                                  value={commentText}
                                  onChange={(e) => setCommentText(e.target.value)}
                                />
                                <button className="absolute bottom-2 right-2 text-blue-600 hover:bg-blue-50 p-1 rounded">
                                   <Send className="w-4 h-4" />
                                </button>
                             </div>
                             <p className="text-xs text-slate-400 mt-1">Pro tip: press M to comment</p>
                          </div>
                       </div>
                    </div>
                 )}
              </div>
           </div>

           {/* Right: Sidebar Properties */}
           <div className="w-80 border-l border-slate-100 bg-slate-50/50 p-6 overflow-y-auto">
              <div className="space-y-6">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Status</label>
                    <select 
                       className={`w-full text-sm font-medium rounded border-slate-200 py-1.5 ${STATUS_CONFIG[issue.status].bg} ${STATUS_CONFIG[issue.status].color}`}
                       value={issue.status}
                       onChange={(e) => onUpdate({...issue, status: e.target.value as IssueStatus})}
                    >
                       {Object.values(IssueStatus).map(s => (
                          <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                       ))}
                    </select>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Assignee</label>
                    <div className="flex items-center space-x-2 bg-white p-2 rounded border border-slate-200 shadow-sm cursor-pointer hover:border-blue-300 transition-colors">
                       <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                       <select 
                          className="text-sm text-slate-700 flex-1 bg-transparent border-none focus:ring-0 p-0"
                          value={issue.assigneeId || ''}
                          onChange={(e) => onUpdate({...issue, assigneeId: e.target.value})}
                       >
                          <option value="">Unassigned</option>
                          {users.map(u => (
                             <option key={u.id} value={u.id}>{u.name}</option>
                          ))}
                       </select>
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Priority</label>
                    <div className="flex items-center space-x-2">
                       {React.createElement(PRIORITY_ICONS[issue.priority].icon, { className: `w-4 h-4 ${PRIORITY_ICONS[issue.priority].color}` })}
                       <select 
                          className="bg-transparent text-sm text-slate-700 border-none focus:ring-0 p-0 cursor-pointer"
                          value={issue.priority}
                          onChange={(e) => onUpdate({...issue, priority: e.target.value as IssuePriority})}
                       >
                          {Object.values(IssuePriority).map(p => <option key={p} value={p}>{p}</option>)}
                       </select>
                    </div>
                 </div>
                 
                 <div className="pt-4 border-t border-slate-200">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Story Points</label>
                    <input 
                      type="number"
                      className="w-full bg-white border border-slate-200 rounded p-2 text-sm"
                      value={issue.storyPoints || ''}
                      onChange={(e) => onUpdate({...issue, storyPoints: parseInt(e.target.value)})}
                    />
                 </div>
                 
                 <div className="text-xs text-slate-400 pt-4">
                    <div>Created {new Date(issue.createdAt).toLocaleDateString()}</div>
                    <div>Updated {new Date(issue.updatedAt).toLocaleDateString()}</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default IssueModal;
