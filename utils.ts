
import { Location } from '../../data/campusData';

export const getCategoryColor = (category: Location['category']): string => {
  switch(category) {
    case 'academic': return '#4f46e5';
    case 'residential': return '#10b981';
    case 'dining': return '#f59e0b';
    case 'athletic': return '#ef4444';
    case 'administrative': return '#8b5cf6';
    case 'parking': return '#6b7280';
    default: return '#4f46e5';
  }
};
