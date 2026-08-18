import React from 'react';
export const ProductionProgress: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="w-full bg-slate-100 rounded-full h-2">
    <div className="bg-pink-600 h-2 rounded-full" style={{ width: `${progress}%` }} />
  </div>
);