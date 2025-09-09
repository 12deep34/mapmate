
import { useState, useEffect } from 'react';
import { useJsApiLoader } from '@react-google-maps/api';

const libraries: ("places" | "drawing" | "geometry" | "visualization")[] = ["places"];

/**
 * Custom hook to load the Google Maps API
 * This prevents issues with conditional hook calling
 */
const useGoogleMapsLoader = (apiKey: string) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<Error | null>(null);
  
  // Only attempt to load the API if we have a key
  useEffect(() => {
    if (!apiKey) {
      setIsLoaded(false);
      setLoadError(null);
      return;
    }
    
    // Define a unique ID for this script loader instance
    const loaderId = `google-maps-loader-${Date.now()}`;
    
    const script = document.createElement('script');
    script.id = loaderId;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=initMap`;
    script.async = true;
    script.defer = true;
    
    // Create global callback
    window.initMap = function() {
      setIsLoaded(true);
    };
    
    script.onerror = function(e) {
      setLoadError(new Error('Failed to load Google Maps API script'));
      console.error('Error loading Google Maps API:', e);
    };
    
    document.head.appendChild(script);
    
    return () => {
      // Clean up
      if (document.getElementById(loaderId)) {
        document.getElementById(loaderId)?.remove();
      }
      delete window.initMap;
    };
  }, [apiKey]);
  
  return { isLoaded, loadError };
};

// Add window.initMap to global types
declare global {
  interface Window {
    initMap: () => void;
  }
}

export default useGoogleMapsLoader;
