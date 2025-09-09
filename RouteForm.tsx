import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Location } from '../types/campus';
import { MapPinIcon, LocateIcon, ArrowRightIcon, Navigation } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { usePlacesAutocomplete } from '../hooks/usePlacesAutocomplete';

interface RouteFormProps {
  map: google.maps.Map | null;
  onCalculateRoute: (fromId: string, toId: string) => void;
  isLoading: boolean;
}

const RouteForm: React.FC<RouteFormProps> = ({ map, onCalculateRoute, isLoading }) => {
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');
  const [fromLocation, setFromLocation] = useState<Location | null>(null);
  const [toLocation, setToLocation] = useState<Location | null>(null);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  
  const { predictions: fromPredictions, loading: fromLoading } = usePlacesAutocomplete(map, fromSearch);
  const { predictions: toPredictions, loading: toLoading } = usePlacesAutocomplete(map, toSearch);
  
  const { toast } = useToast();

  useEffect(() => {
    console.log("From predictions:", fromPredictions);
    console.log("To predictions:", toPredictions);
  }, [fromPredictions, toPredictions]);

  const handleSelectFromSuggestion = (location: Location) => {
    console.log("Selected from location:", location);
    setFromLocation(location);
    setFromSearch(location.name);
    setShowFromSuggestions(false);
  };

  const handleSelectToSuggestion = (location: Location) => {
    console.log("Selected to location:", location);
    setToLocation(location);
    setToSearch(location.name);
    setShowToSuggestions(false);
  };

  const handleCalculateRoute = () => {
    if (!fromLocation?.id || !toLocation?.id) {
      toast({
        variant: "destructive",
        title: "Missing locations",
        description: "Please select both a starting point and destination.",
      });
      return;
    }
    
    console.log("Calculating route:", fromLocation, toLocation);
    onCalculateRoute(fromLocation.id, toLocation.id);
  };

  const handleSwapLocations = () => {
    const tempLocation = fromLocation;
    const tempSearch = fromSearch;
    
    setFromLocation(toLocation);
    setFromSearch(toSearch);
    setToLocation(tempLocation);
    setToSearch(tempSearch);
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      toast({
        title: "Getting your location",
        description: "Please wait while we determine your position...",
      });
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const currentLocation: Location = {
            id: 'current-location',
            name: 'Current Location',
            coordinates: {
              x: position.coords.longitude,
              y: position.coords.latitude
            },
            category: 'administrative',
            description: 'Your current location'
          };
          
          // Store current location in localStorage for the useRoutes hook
          localStorage.setItem('current_lat', position.coords.latitude.toString());
          localStorage.setItem('current_lng', position.coords.longitude.toString());
          
          setFromLocation(currentLocation);
          setFromSearch('Current Location');
          setShowFromSuggestions(false);
          
          toast({
            title: "Location found!",
            description: "Using your current location as starting point.",
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          toast({
            variant: "destructive",
            title: "Location error",
            description: "Could not determine your location. Please select manually.",
          });
        }
      );
    } else {
      toast({
        variant: "destructive",
        title: "Geolocation not supported",
        description: "Your browser doesn't support geolocation. Please select a location manually.",
      });
    }
  };

  return (
    <Card className="p-4">
      <h2 className="text-lg font-semibold mb-4">Find Your Way</h2>
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-campus-secondary" />
              <label className="text-sm font-medium">Starting Point</label>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex items-center text-xs text-campus-primary"
              onClick={handleUseCurrentLocation}
            >
              <Navigation className="h-3 w-3 mr-1" />
              Use my location
            </Button>
          </div>
          
          <div className="relative">
            <Input
              value={fromSearch}
              onChange={(e) => {
                setFromSearch(e.target.value);
                setShowFromSuggestions(true);
                if (!e.target.value.trim()) {
                  setFromLocation(null);
                }
              }}
              placeholder="Search for starting point..."
              className="w-full"
            />
            
            {showFromSuggestions && fromSearch.trim() !== '' && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {fromLoading && (
                  <div className="px-4 py-2 text-gray-500">Loading...</div>
                )}
                
                {!fromLoading && fromPredictions.length === 0 && (
                  <div className="px-4 py-2 text-gray-500">No results found. Try a different search.</div>
                )}
                
                {fromPredictions.map((location) => (
                  <div
                    key={location.id}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSelectFromSuggestion(location)}
                  >
                    <div className="font-medium">{location.name}</div>
                    {location.description && (
                      <div className="text-xs text-gray-500">{location.description}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="relative flex justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="relative bg-white hover:bg-gray-100 border border-gray-200 rounded-full"
            onClick={handleSwapLocations}
          >
            <ArrowRightIcon className="h-4 w-4 rotate-90" />
            <span className="sr-only">Swap locations</span>
          </Button>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <LocateIcon className="h-4 w-4 text-campus-primary" />
            <label className="text-sm font-medium">Destination</label>
          </div>
          
          <div className="relative">
            <Input
              value={toSearch}
              onChange={(e) => {
                setToSearch(e.target.value);
                setShowToSuggestions(true);
                if (!e.target.value.trim()) {
                  setToLocation(null);
                }
              }}
              placeholder="Search for destination..."
              className="w-full"
            />
            
            {showToSuggestions && toSearch.trim() !== '' && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {toLoading && (
                  <div className="px-4 py-2 text-gray-500">Loading...</div>
                )}
                
                {!toLoading && toPredictions.length === 0 && (
                  <div className="px-4 py-2 text-gray-500">No results found. Try a different search.</div>
                )}
                
                {toPredictions.map((location) => (
                  <div
                    key={location.id}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSelectToSuggestion(location)}
                  >
                    <div className="font-medium">{location.name}</div>
                    {location.description && (
                      <div className="text-xs text-gray-500">{location.description}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <Button
          className="w-full bg-campus-primary hover:bg-campus-secondary flex items-center justify-center gap-2"
          onClick={handleCalculateRoute}
          disabled={!fromLocation || !toLocation || isLoading}
        >
          {isLoading ? (
            "Finding Route..."
          ) : (
            <>
              <MapPinIcon className="h-4 w-4" />
              Show Directions
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

export default RouteForm;
