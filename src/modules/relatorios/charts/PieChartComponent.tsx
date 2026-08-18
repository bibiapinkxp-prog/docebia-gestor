import React from 'react';

export const PieChartComponent: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-40">
      <div className="w-28 h-28 rounded-full border-8 border-pink-500 border-t-emerald-500 border-r-amber-400 animate-spin-slow"></div>
    </div>
  );
};