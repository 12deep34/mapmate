
import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { ExternalLink, Key, Map } from 'lucide-react';

interface MapApiKeyManagerProps {
  onKeySet: (key: string) => void;
}

const MAP_API_KEY_STORAGE = 'google-maps-api-key';
// Demo API key (restricted and rate-limited for demo purposes only)
const DEMO_API_KEY = 'AIzaSyDat02bOQj5AyIbouq3NMGBJLkhOoIQ74s';

export const MapApiKeyManager: React.FC<MapApiKeyManagerProps> = ({ onKeySet }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const { toast } = useToast();

  // Check for existing key on mount
  useEffect(() => {
    const storedKey = localStorage.getItem(MAP_API_KEY_STORAGE);
    
    if (storedKey) {
      // If we have a stored key, use it
      onKeySet(storedKey);
    } else {
      // If no key is found, show the dialog
      setIsOpen(true);
    }
  }, [onKeySet]);

  const handleSaveKey = () => {
    if (!apiKey.trim()) {
      toast({
        variant: "destructive",
        title: "API Key Required",
        description: "Please enter a valid Google Maps API key",
      });
      return;
    }

    localStorage.setItem(MAP_API_KEY_STORAGE, apiKey);
    onKeySet(apiKey);
    setIsOpen(false);
    toast({
      title: "API Key Saved",
      description: "Your Google Maps API key has been saved successfully",
    });
  };

  const handleClearKey = () => {
    localStorage.removeItem(MAP_API_KEY_STORAGE);
    setApiKey('');
    setIsOpen(true);
    toast({
      title: "API Key Removed",
      description: "Your Google Maps API key has been removed",
    });
  };

  const handleUseDemoKey = () => {
    localStorage.setItem(MAP_API_KEY_STORAGE, DEMO_API_KEY);
    onKeySet(DEMO_API_KEY);
    setIsOpen(false);
    toast({
      title: "Demo API Key Applied",
      description: "Using demo API key with limited functionality",
    });
  };

  // Prevent closing dialog if no key is set
  const handleOpenChange = (open: boolean) => {
    // Only allow closing if we have a key
    if (!open && !localStorage.getItem(MAP_API_KEY_STORAGE)) {
      return;
    }
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Map className="h-5 w-5" />
            Google Maps API Key
          </DialogTitle>
          <DialogDescription>
            Enter your Google Maps API key to use the campus map features.
          </DialogDescription>
        </DialogHeader>

        {!showDemo ? (
          <>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Input
                  placeholder="Enter your Google Maps API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground">
                  Your API key is stored locally in your browser and never sent to our servers.
                </div>
              </div>
            </div>

            <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-0">
              <Button
                variant="outline"
                type="button"
                className="text-xs"
                onClick={() => setShowDemo(true)}
              >
                I don't have an API key
              </Button>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button className="flex-1" onClick={handleSaveKey}>
                  <Key className="mr-2 h-4 w-4" />
                  Save API Key
                </Button>
                {localStorage.getItem(MAP_API_KEY_STORAGE) && (
                  <Button variant="destructive" onClick={handleClearKey}>
                    Clear
                  </Button>
                )}
              </div>
            </DialogFooter>
          </>
        ) : (
          <div className="space-y-4">
            <Card className="border-amber-200 bg-amber-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-amber-700">Using a demo API key</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-amber-700">
                  You can use our demo API key with limited functionality for testing purposes.
                  <br />
                  <br />
                  For full functionality, we recommend getting your own API key from Google Cloud Console.
                </CardDescription>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button 
                  className="w-full bg-amber-500 hover:bg-amber-600"
                  onClick={handleUseDemoKey}
                >
                  Use Demo Key
                </Button>
                <Button
                  variant="outline"
                  className="w-full text-xs"
                  onClick={() => setShowDemo(false)}
                >
                  I have an API key
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-xs"
                  onClick={() => window.open('https://console.cloud.google.com/google/maps-apis/start', '_blank')}
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Get API key from Google Cloud Console
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
