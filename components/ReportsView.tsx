
import React from 'react';
import { Project } from '../types';
import { dataService } from '../services/dataService';

const ReportsView: React.FC<{ project: Project }> = ({ project }) => {
  const velocityData = dataService.getVelocityData(project.id);
  const maxPoints = Math.max(...velocityData.map(d => Math.max(d.committed, d.completed)), 10) * 1.2;

  // Simple SVG Chart for Velocity
  const chartHeight = 300;
  const barWidth = 40;
  const gap = 30;
  const startX = 50;

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Reports</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Velocity Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
           <h3 className="font-bold text-lg mb-4 text-slate-700">Sprint Velocity</h3>
           <div className="relative h-[350px] w-full">
             <svg width="100%" height="100%" viewBox={`0 0 ${velocityData.length * (barWidth*2 + gap) + 100} ${chartHeight + 50}`}>
                {/* Axis Lines */}
                <line x1={startX} y1="0" x2={startX} y2={chartHeight} stroke="#e2e8f0" strokeWidth="2" />
                <line x1={startX} y1={chartHeight} x2="100%" y2={chartHeight} stroke="#e2e8f0" strokeWidth="2" />
                
                {/* Bars */}
                {velocityData.map((d, i) => {
                   const x = startX + 20 + i * (barWidth * 2 + gap);
                   const hCommitted = (d.committed / maxPoints) * chartHeight;
                   const hCompleted = (d.completed / maxPoints) * chartHeight;
                   
                   return (
                     <g key={i}>
                        {/* Committed Bar */}
                        <rect 
                          x={x} 
                          y={chartHeight - hCommitted} 
                          width={barWidth} 
                          height={hCommitted} 
                          fill="#cbd5e1" 
                          rx="4"
                        />
                        {/* Completed Bar */}
                        <rect 
                          x={x + barWidth + 4} 
                          y={chartHeight - hCompleted} 
                          width={barWidth} 
                          height={hCompleted} 
                          fill="#3b82f6" 
                          rx="4"
                        />
                        {/* Label */}
                        <text x={x + barWidth} y={chartHeight + 20} textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="500">
                           {d.name.split(':')[0]}
                        </text>
                     </g>
                   )
                })}
             </svg>
             <div className="flex justify-center mt-4 space-x-6">
                <div className="flex items-center text-sm text-slate-600">
                   <div className="w-3 h-3 bg-slate-300 mr-2 rounded"></div> Committed
                </div>
                <div className="flex items-center text-sm text-slate-600">
                   <div className="w-3 h-3 bg-blue-500 mr-2 rounded"></div> Completed
                </div>
             </div>
           </div>
        </div>

        {/* Fake Burndown */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
           <h3 className="font-bold text-lg mb-4 text-slate-700">Sprint Burndown</h3>
           <div className="flex items-center justify-center h-[300px] bg-slate-50 rounded text-slate-400 border border-dashed border-slate-200">
              <div className="text-center">
                 <p className="mb-2">Chart placeholder</p>
                 <p className="text-xs">Would require real-time historical data tracking</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsView;
