
import React from 'react';
import { Location } from '../../data/campusData';

interface LocationInfoWindowProps {
  location: Location;
}

const LocationInfoWindow: React.FC<LocationInfoWindowProps> = ({ location }) => {
  return (
    <g>
      <rect
        x={location.coordinates.x - 75}
        y={location.coordinates.y - 50}
        width="150"
        height="35"
        rx="4"
        ry="4"
        fill="white"
        stroke="#ccc"
        strokeWidth="1"
      />
      <text
        x={location.coordinates.x}
        y={location.coordinates.y - 35}
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill="#333"
      >
        {location.name}
      </text>
      <text
        x={location.coordinates.x}
        y={location.coordinates.y - 20}
        textAnchor="middle"
        fontSize="8"
        fill="#666"
      >
        {location.description?.length > 30 
          ? location.description?.substring(0, 30) + '...' 
          : location.description}
      </text>
    </g>
  );
};

export default LocationInfoWindow;
