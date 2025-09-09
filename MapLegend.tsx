
import React from 'react';
import { getCategoryColor } from './utils';

const MapLegend = () => {
  return (
    <div className="absolute top-4 right-4 bg-white p-2 rounded shadow-md z-10">
      <h3 className="text-sm font-semibold mb-1">Legend</h3>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
        {['academic', 'residential', 'dining', 'athletic', 'administrative', 'parking'].map((category) => (
          <div key={category} className="flex items-center gap-1">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: getCategoryColor(category as any) }}
            />
            <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapLegend;
