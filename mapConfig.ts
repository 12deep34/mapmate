export const SRM_BOUNDS = {
  north: 12.8350,
  south: 12.8150,
  east: 80.0520,
  west: 80.0320
};

export const campusCenter = {
  lat: 12.8230,
  lng: 80.0420
};

export const mapContainerStyle = {
  width: '100%',
  height: '600px',
  borderRadius: '0.5rem'
};

export const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: true,
  minZoom: 14,
  maxZoom: 19,
  restriction: {
    latLngBounds: SRM_BOUNDS,
    strictBounds: true
  },
  gestureHandling: 'cooperative',
  styles: [
    {
      featureType: 'poi',
      elementType: 'labels',
      stylers: [{ visibility: 'off' }]
    }
  ]
};

export const convertToLatLng = (x: number, y: number) => {
  const latFactor = 0.0003;
  const lngFactor = 0.0004;
  
  return {
    lat: campusCenter.lat - ((y - 300) * latFactor),
    lng: campusCenter.lng + ((x - 400) * lngFactor)
  };
};

export const convertPathToLatLng = (path: Array<{x: number, y: number}>) => {
  return path.map(point => convertToLatLng(point.x, point.y));
};
