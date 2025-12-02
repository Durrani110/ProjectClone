
import React from 'react';
import { Issue, Project } from '../types';
import { differenceInDays, addDays, format, startOfWeek, endOfWeek, parseISO } from 'date-fns';

interface GanttChartProps {
  tasks: Issue[];
  project: Project;
}

const GanttChart: React.FC<GanttChartProps> = ({ tasks, project }) => {
  const startDate = parseISO(project.startDate || new Date().toISOString());
  const endDate = parseISO(project.endDate || addDays(new Date(), 30).toISOString());
  const totalDays = differenceInDays(endDate, startDate) + 1;
  const dayWidth = 40;
  const headerHeight = 50;
  const rowHeight = 50;
  
  const chartWidth = totalDays * dayWidth;
  const chartHeight = tasks.length * rowHeight + headerHeight;

  // Generate date markers
  const dates = [];
  for (let i = 0; i < totalDays; i++) {
    dates.push(addDays(startDate, i));
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow border border-slate-200">
      <div className="relative" style={{ width: `${chartWidth}px`, height: `${chartHeight}px` }}>
        
        {/* Grid Lines Vertical */}
        {dates.map((date, i) => (
          <div 
            key={i} 
            className={`absolute top-0 bottom-0 border-r ${date.getDay() === 0 || date.getDay() === 6 ? 'bg-slate-50' : ''} border-slate-100`}
            style={{ left: `${i * dayWidth}px`, width: `${dayWidth}px` }}
          />
        ))}

        {/* Header Dates */}
        <div className="absolute top-0 left-0 right-0 h-[50px] border-b border-slate-200 bg-slate-50 flex">
           {dates.map((date, i) => (
             <div 
               key={i} 
               className="flex-shrink-0 flex flex-col items-center justify-center text-xs text-slate-500 border-r border-slate-200"
               style={{ width: `${dayWidth}px` }}
             >
               <span className="font-bold">{format(date, 'd')}</span>
               <span>{format(date, 'EEEEE')}</span>
             </div>
           ))}
        </div>

        {/* Task Bars */}
        <div className="absolute top-[50px] left-0 right-0">
          {tasks.map((task, index) => {
             // Calculate position
             const taskStart = task.createdAt ? parseISO(task.createdAt) : startDate;
             const taskEnd = task.dueDate ? parseISO(task.dueDate) : addDays(taskStart, 2);
             
             let offsetDays = differenceInDays(taskStart, startDate);
             let durationDays = differenceInDays(taskEnd, taskStart) + 1;

             // Clamp
             if (offsetDays < 0) {
                durationDays += offsetDays;
                offsetDays = 0;
             }

             const left = offsetDays * dayWidth;
             const width = Math.max(durationDays * dayWidth, dayWidth); // Min width 1 day

             return (
               <div 
                 key={task.id} 
                 className="absolute border-b border-slate-100 hover:bg-slate-50 flex items-center px-4 transition-colors group"
                 style={{ top: `${index * rowHeight}px`, height: `${rowHeight}px`, width: '100%', minWidth: `${chartWidth}px` }}
               >
                 {/* The Bar */}
                 <div
                   className={`absolute h-6 rounded-full shadow-sm ${
                     task.status === 'DONE' ? 'bg-emerald-400' :
                     task.status === 'IN_PROGRESS' ? 'bg-blue-400' : 'bg-slate-300'
                   }`}
                   style={{ left: `${left}px`, width: `${width}px` }}
                 >
                   {/* Tooltip on hover */}
                   <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-0 bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10 pointer-events-none">
                     {task.title} ({durationDays} days)
                   </div>
                 </div>
                 
                 {/* Task Label (sticky-ish visually) */}
                 <span className="sticky left-0 bg-white/50 px-2 py-0.5 text-xs font-medium text-slate-700 truncate max-w-[200px] z-0 ml-2 backdrop-blur-sm rounded">
                   {task.title}
                 </span>
               </div>
             );
          })}
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
