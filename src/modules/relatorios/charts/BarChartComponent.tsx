import React from 'react';

export const BarChartComponent: React.FC<{ data?: any }> = () => {
  return (
    <div className="h-44 w-full flex items-end justify-between gap-2 px-2 pt-4">
      <div className="flex-1 bg-slate-200 h-1/2 rounded-t-lg"></div>
      <div className="flex-1 bg-slate-300 h-3/4 rounded-t-lg"></div>
      <div className="flex-1 bg-pink-500 h-full rounded-t-lg"></div>
      <div className="flex-1 bg-pink-300 h-2/3 rounded-t-lg"></div>
    </div>
  );
};