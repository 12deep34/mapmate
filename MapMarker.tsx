
import React from 'react';
import { Marker, InfoWindow } from '@react-google-maps/api';
import { Location } from '../../types/campus';
import { convertToLatLng } from './mapConfig';
import { getCategoryColor } from './utils';

interface MapMarkerProps {
  location: Location;
  isSelected: boolean;
  infoWindowId: string | null;
  onLocationClick: (locationId: string) => void;
  setInfoWindowId: (id: string | null) => void;
}

const MapMarker: React.FC<MapMarkerProps> = ({
  location,
  isSelected,
  infoWindowId,
  onLocationClick,
  setInfoWindowId
}) => {
  const position = convertToLatLng(location.coordinates.x, location.coordinates.y);

  return (
    <Marker
      position={position}
      onClick={() => {
        onLocationClick(location.id);
        setInfoWindowId(location.id === infoWindowId ? null : location.id);
      }}
      icon={{
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: getCategoryColor(location.category),
        fillOpacity: 0.8,
        strokeWeight: 2,
        strokeColor: isSelected ? '#ffffff' : getCategoryColor(location.category),
        scale: isSelected ? 10 : 8,
      }}
      label={{
        text: location.name,
        color: '#333',
        fontWeight: isSelected ? 'bold' : 'normal',
        fontSize: '12px',
        className: 'marker-label'
      }}
    >
      {infoWindowId === location.id && (
        <InfoWindow onCloseClick={() => setInfoWindowId(null)}>
          <div className="p-2 max-w-[200px]">
            <h3 className="font-bold text-sm">{location.name}</h3>
            {location.description && (
              <p className="text-xs text-gray-600">{location.description}</p>
            )}
            <p className="text-xs mt-1 text-campus-primary">
              {location.category.charAt(0).toUpperCase() + location.category.slice(1)}
            </p>
          </div>
        </InfoWindow>
      )}
    </Marker>
  );
};

export default MapMarker;
