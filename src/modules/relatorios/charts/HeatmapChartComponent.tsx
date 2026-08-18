import React from 'react';

export const HeatmapChartComponent: React.FC = () => {
  return (
    <div className="grid grid-cols-7 gap-1 p-2 bg-slate-50 rounded-xl">
      {Array.from({ length: 28 }).map((_, i) => {
        const opacity = (i % 5) * 0.2 + 0.1;
        return (
          <div
            key={i}
            className="h-6 rounded-md bg-pink-600"
            style={{ opacity }}
            title={`Dia ${i + 1}`}
          />
        );
      })}
    </div>
  );
};