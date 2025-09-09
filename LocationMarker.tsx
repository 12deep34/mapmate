
import React from 'react';
import { Location } from '../../data/campusData';
import { getCategoryColor } from './utils';
import LocationInfoWindow from './LocationInfoWindow';

interface LocationMarkerProps {
  location: Location;
  isSelected: boolean;
  infoWindowId: string | null;
  onLocationClick: (locationId: string) => void;
  setInfoWindowId: (id: string | null) => void;
}

const LocationMarker: React.FC<LocationMarkerProps> = ({
  location,
  isSelected,
  infoWindowId,
  onLocationClick,
  setInfoWindowId
}) => {
  const circleRadius = isSelected ? 10 : 8;

  return (
    <g key={location.id}>
      <circle
        cx={location.coordinates.x}
        cy={location.coordinates.y}
        r={circleRadius}
        fill={getCategoryColor(location.category)}
        fillOpacity="0.8"
        stroke={isSelected ? 'white' : getCategoryColor(location.category)}
        strokeWidth="2"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          onLocationClick(location.id);
          setInfoWindowId(location.id === infoWindowId ? null : location.id);
        }}
      />
      
      <text
        x={location.coordinates.x}
        y={location.coordinates.y + circleRadius + 15}
        textAnchor="middle"
        fontSize="10"
        fill="#333"
        fontWeight={isSelected ? 'bold' : 'normal'}
      >
        {location.name}
      </text>

      {infoWindowId === location.id && (
        <LocationInfoWindow location={location} />
      )}
    </g>
  );
};

export default LocationMarker;
