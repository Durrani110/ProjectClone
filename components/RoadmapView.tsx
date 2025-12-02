
import React from 'react';
import { Issue, IssueType } from '../types';
import { addDays, differenceInDays, format, parseISO, startOfMonth, endOfMonth, eachMonthOfInterval } from 'date-fns';
import { Zap } from 'lucide-react';

interface RoadmapViewProps {
  epics: Issue[];
}

const RoadmapView: React.FC<RoadmapViewProps> = ({ epics }) => {
  if (epics.length === 0) return <div className="p-10 text-center text-slate-500">No Epics defined</div>;

  const today = new Date();
  const start = startOfMonth(addDays(today, -60));
  const end = endOfMonth(addDays(today, 90));
  const months = eachMonthOfInterval({ start, end });
  const totalDays = differenceInDays(end, start) + 1;
  const pxPerDay = 3;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 flex justify-between items-center">
         <h2 className="text-lg font-bold">Roadmap</h2>
         <div className="flex items-center space-x-2 text-sm text-slate-500">
           <span className="flex items-center"><div className="w-3 h-3 bg-purple-500 rounded mr-2"></div> Epic</span>
           <span className="flex items-center"><div className="w-3 h-3 bg-blue-500 rounded mr-2"></div> Task</span>
         </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden relative">
        {/* Header (Months) */}
        <div className="flex border-b border-slate-200 bg-slate-50 sticky top-0 z-10">
           <div className="w-64 flex-shrink-0 border-r border-slate-200 p-3 text-xs font-bold text-slate-500 uppercase">
             Epic Name
           </div>
           <div className="flex relative" style={{ width: totalDays * pxPerDay }}>
              {months.map(month => (
                 <div 
                   key={month.toISOString()} 
                   className="border-r border-slate-200 p-3 text-xs font-bold text-slate-500 uppercase truncate"
                   style={{ width: differenceInDays(endOfMonth(month), startOfMonth(month)) * pxPerDay }}
                 >
                   {format(month, 'MMMM yyyy')}
                 </div>
              ))}
           </div>
        </div>
        
        {/* Rows */}
        <div className="relative">
           {/* Grid Background */}
           <div className="absolute inset-0 flex left-64 pointer-events-none">
              {months.map(month => (
                 <div 
                   key={`grid-${month.toISOString()}`} 
                   className="border-r border-slate-100 h-full"
                   style={{ width: differenceInDays(endOfMonth(month), startOfMonth(month)) * pxPerDay }}
                 />
              ))}
           </div>

           {/* Epics */}
           {epics.map(epic => {
              const epicStart = epic.startDate ? parseISO(epic.startDate) : today;
              const epicEnd = epic.endDate ? parseISO(epic.endDate) : addDays(today, 14);
              
              const offset = Math.max(0, differenceInDays(epicStart, start));
              const duration = differenceInDays(epicEnd, epicStart);
              
              return (
                 <div key={epic.id} className="flex border-b border-slate-100 hover:bg-slate-50 transition-colors h-12 relative group">
                    <div className="w-64 flex-shrink-0 border-r border-slate-200 p-3 flex items-center bg-white z-10 sticky left-0">
                       <Zap className="w-4 h-4 text-purple-600 mr-2" />
                       <span className="text-sm font-medium truncate">{epic.title}</span>
                    </div>
                    
                    <div className="relative h-full w-full">
                       <div 
                         className="absolute top-3 h-6 bg-purple-500 rounded-md shadow-sm hover:bg-purple-600 cursor-pointer transition-colors"
                         style={{
                            left: offset * pxPerDay,
                            width: Math.max(20, duration * pxPerDay)
                         }}
                       >
                         {/* Hover info */}
                       </div>
                    </div>
                 </div>
              )
           })}

           {/* Today Line */}
           <div 
             className="absolute top-0 bottom-0 border-l-2 border-red-500 z-0 pointer-events-none"
             style={{ left: (256 + differenceInDays(today, start) * pxPerDay) + 'px' }} // 256 is sidebar width
           >
             <div className="bg-red-500 text-white text-[10px] px-1 py-0.5 rounded absolute -top-2 -left-3">Today</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapView;
