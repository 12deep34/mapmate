
import React from 'react';
import { Marker, Polyline } from '@react-google-maps/api';
import { Route } from '../../types/campus';
import { convertToLatLng, convertPathToLatLng } from './mapConfig';

interface RouteDisplayProps {
  route: Route;
}

const RouteDisplay: React.FC<RouteDisplayProps> = ({ route }) => {
  return (
    <>
      <Polyline
        path={convertPathToLatLng(route.path)}
        options={{
          strokeColor: '#4f46e5',
          strokeOpacity: 0.8,
          strokeWeight: 5,
        }}
      />
      <Marker
        position={convertToLatLng(route.from.coordinates.x, route.from.coordinates.y)}
        icon={{
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: '#10b981',
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: '#ffffff',
          scale: 10,
        }}
        label={{
          text: "Start",
          color: '#10b981',
          fontWeight: 'bold',
          fontSize: '14px',
          className: 'route-marker-label'
        }}
      />
      <Marker
        position={convertToLatLng(route.to.coordinates.x, route.to.coordinates.y)}
        icon={{
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: '#ef4444',
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: '#ffffff',
          scale: 10,
        }}
        label={{
          text: "End",
          color: '#ef4444',
          fontWeight: 'bold',
          fontSize: '14px',
          className: 'route-marker-label'
        }}
      />
    </>
  );
};

export default RouteDisplay;
