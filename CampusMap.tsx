
import React from 'react';
import { Location, Route } from '../types/campus';
import MapLegend from './map/MapLegend';
import MapFooter from './map/MapFooter';
import CampusGoogleMap from './map/GoogleMap';

interface CampusMapProps {
  locations?: Location[]; // Making this optional
  selectedRoute: Route | null;
  selectedLocation: string | null;
  onLocationClick: (locationId: string) => void;
}

const CampusMap: React.FC<CampusMapProps> = ({
  locations = [], // Provide default empty array
  selectedRoute,
  selectedLocation,
  onLocationClick
}) => {
  return (
    <div className="relative w-full h-[600px] overflow-hidden border rounded-lg shadow-lg bg-gray-100">
      <MapLegend />
      
      <CampusGoogleMap
        locations={locations}
        selectedRoute={selectedRoute}
        selectedLocation={selectedLocation}
        onLocationClick={onLocationClick}
      />
      
      <MapFooter />
    </div>
  );
};

export default CampusMap;
