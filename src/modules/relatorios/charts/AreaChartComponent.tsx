import React from 'react';

export const AreaChartComponent: React.FC<{ data?: any }> = () => {
  return (
    <div className="h-44 w-full bg-linear-to-b from-pink-500/10 to-transparent border-b-2 border-pink-500 rounded-xl flex items-end justify-between px-4 pb-2 text-[10px] text-slate-400 font-bold">
      <div className="h-1/3 w-8 bg-pink-400/30 rounded-t-xs"></div>
      <div className="h-2/3 w-8 bg-pink-400/40 rounded-t-xs"></div>
      <div className="h-1/2 w-8 bg-pink-400/30 rounded-t-xs"></div>
      <div className="h-3/4 w-8 bg-pink-500/60 rounded-t-xs"></div>
      <div className="h-full w-8 bg-pink-600 rounded-t-xs"></div>
    </div>
  );
};