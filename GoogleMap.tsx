
import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap } from '@react-google-maps/api';
import { Location, Route } from '../../types/campus';
import './GoogleMap.css';
import { Skeleton } from '../ui/skeleton';
import { MapApiKeyManager } from './MapApiKeyManager';
import useGoogleMapsLoader from './useGoogleMapsLoader';
import MapMarker from './MapMarker';
import RouteDisplay from './RouteDisplay';
import { mapContainerStyle, mapOptions, campusCenter, convertToLatLng } from './mapConfig';
import { Input } from '../ui/input';
import { Search } from 'lucide-react';
import RouteForm from '../RouteForm';
import useRoutes from '../../hooks/useRoutes';

interface CampusGoogleMapProps {
  locations: Location[];
  selectedRoute: Route | null;
  selectedLocation: string | null;
  onLocationClick: (locationId: string) => void;
}

const CampusGoogleMap: React.FC<CampusGoogleMapProps> = ({
  locations,
  selectedRoute,
  selectedLocation,
  onLocationClick
}) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [apiKey, setApiKey] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const { route, loading, calculateRoute } = useRoutes();
  
  const handleApiKeySet = useCallback((key: string) => {
    setApiKey(key);
  }, []);

  const { isLoaded, loadError } = useGoogleMapsLoader(apiKey);
  
  const onLoad = useCallback((map: google.maps.Map) => {
    console.log("Map loaded successfully");
    setMap(map);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    if (term && locations.length > 0) {
      const foundLocation = locations.find(loc => 
        loc.name.toLowerCase().includes(term) ||
        loc.category.toLowerCase().includes(term)
      );
      
      if (foundLocation) {
        const position = convertToLatLng(foundLocation.coordinates.x, foundLocation.coordinates.y);
        map?.panTo(new google.maps.LatLng(position.lat, position.lng));
        map?.setZoom(18);
        onLocationClick(foundLocation.id);
      }
    }
  };
  
  useEffect(() => {
    if (loadError) {
      console.error("Error loading maps:", loadError);
    }
  }, [loadError]);
  
  useEffect(() => {
    if (map && selectedRoute && selectedRoute.path.length > 0) {
      try {
        // Create a valid LatLngBounds object
        const bounds = new google.maps.LatLngBounds();
        
        // Add each point in the path to bounds
        selectedRoute.path.forEach(point => {
          const latLng = convertToLatLng(point.x, point.y);
          bounds.extend(new google.maps.LatLng(latLng.lat, latLng.lng));
        });
        
        // Make sure the bounds are valid before fitting
        if (bounds.isEmpty()) {
          console.warn("Route bounds are empty, using default center");
          map.setCenter(campusCenter);
        } else {
          // Use setTimeout to ensure the map is ready
          setTimeout(() => {
            if (map) {
              map.fitBounds(bounds);
            }
          }, 100);
        }
      } catch (error) {
        console.error("Error setting map bounds:", error);
        // Fallback to default center
        map.setCenter(campusCenter);
      }
    }
  }, [selectedRoute, map]);
  
  if (!apiKey) {
    return <MapApiKeyManager onKeySet={handleApiKeySet} />;
  }
  
  if (loadError) {
    return <div className="p-4 text-red-500">Error loading maps. Please try again later.</div>;
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-[600px] rounded-lg flex items-center justify-center bg-gray-100">
        <div className="space-y-4 w-[80%]">
          <Skeleton className="h-8 w-[60%] mx-auto" />
          <Skeleton className="h-[400px] w-full" />
          <Skeleton className="h-6 w-[40%] mx-auto" />
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative">
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search locations..."
            value={searchTerm}
            onChange={handleSearch}
            className="pl-10 bg-white/90 backdrop-blur-sm"
          />
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
        </div>
      </div>
      
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={campusCenter}
        zoom={17}
        options={mapOptions}
        onLoad={onLoad}
      >
        {selectedRoute && <RouteDisplay route={selectedRoute} />}
      </GoogleMap>
      
      <div className="absolute bottom-4 left-4 right-4 z-10">
        <RouteForm
          map={map}
          onCalculateRoute={(fromId, toId) => {
            console.log("RouteForm trigger calculation:", fromId, toId);
            calculateRoute(fromId, toId);
            onLocationClick(fromId);
          }}
          isLoading={loading}
        />
      </div>
    </div>
  );
};

export default CampusGoogleMap;
