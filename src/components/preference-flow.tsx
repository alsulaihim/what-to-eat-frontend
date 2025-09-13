'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { MapPin, Users, DollarSign, Utensils, Loader2, ChevronDown, Zap } from 'lucide-react';
import { RecommendationRequest, RecommendationResponse, apiService } from '@/lib/api';
import { RecommendationDisplay } from '@/components/recommendation-display';
import { toast } from 'sonner';

interface PreferenceFlowProps {
  onClose: () => void;
}

type BudgetLevel = 'low' | 'medium' | 'high';

interface Preferences extends Omit<RecommendationRequest, 'latitude' | 'longitude' | 'budget'> {
  location: string;
  latitude?: number;
  longitude?: number;
  budget?: BudgetLevel;
}

const cuisineOptions = [
  'italian', 'chinese', 'mexican', 'american', 'indian', 'japanese', 'thai', 'french',
  'mediterranean', 'korean', 'vietnamese', 'greek', 'spanish', 'brazilian', 'german'
];

const dietaryOptions = [
  'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'nut-free', 'halal', 'kosher', 'keto', 'low-carb'
];

export function PreferenceFlow({ onClose }: PreferenceFlowProps) {
  const [loading, setLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>({
    location: '',
    maxDistance: 10,
    includeTrending: true,
    cuisinePreferences: [],
    dietaryRestrictions: [],
    budget: 'medium' as BudgetLevel,
    partySize: 2,
    mode: 'dine_out',
  });
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);

  const updatePreference = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const getCurrentLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setPreferences(prev => ({ ...prev, latitude, longitude }));
          
          try {
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            );
            const data = await response.json();
            setPreferences(prev => ({ ...prev, location: `${data.city}, ${data.principalSubdivision}` }));
          } catch {
            setPreferences(prev => ({ ...prev, location: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}` }));
          }
        },
        () => {
          toast.error('Unable to get your location. Please enter it manually.');
        }
      );
    } else {
      toast.error('Geolocation is not supported by this browser.');
    }
  }, []);

  // Auto-detect location on mount
  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  const handleGetRecommendations = async () => {
    if (!preferences.location) {
      toast.error('Please enter a location');
      return;
    }

    setLoading(true);

    try {
      let lat = preferences.latitude;
      let lng = preferences.longitude;

      if (!lat || !lng) {
        try {
          // Try multiple geocoding services as fallback
          let geocoded = false;

          // Try Nominatim (OpenStreetMap) first
          try {
            const nominatimResponse = await fetch(
              `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(preferences.location)}&limit=1`
            );
            const nominatimData = await nominatimResponse.json();
            if (nominatimData && nominatimData.length > 0) {
              lat = parseFloat(nominatimData[0].lat);
              lng = parseFloat(nominatimData[0].lon);
              geocoded = true;
            }
          } catch (e) {
            console.warn('Nominatim geocoding failed:', e);
          }

          // Fallback to common coordinates for major cities if geocoding fails
          if (!geocoded) {
            const cityCoords: Record<string, { lat: number; lng: number }> = {
              'new york': { lat: 40.7128, lng: -74.0060 },
              'nyc': { lat: 40.7128, lng: -74.0060 },
              'new york, ny': { lat: 40.7128, lng: -74.0060 },
              'manhattan': { lat: 40.7831, lng: -73.9712 },
              'los angeles': { lat: 34.0522, lng: -118.2437 },
              'chicago': { lat: 41.8781, lng: -87.6298 },
              'san francisco': { lat: 37.7749, lng: -122.4194 },
              'boston': { lat: 42.3601, lng: -71.0589 },
              'miami': { lat: 25.7617, lng: -80.1918 },
            };

            const locationKey = preferences.location.toLowerCase().trim();
            const coords = cityCoords[locationKey];
            if (coords) {
              lat = coords.lat;
              lng = coords.lng;
              geocoded = true;
            }
          }

          if (!geocoded) {
            throw new Error('Could not geocode location. Please try entering coordinates or allow GPS access.');
          }
        } catch {
          throw new Error('Could not geocode location. Please try entering coordinates or allow GPS access.');
        }
      }

      const request: RecommendationRequest = {
        ...preferences,
        latitude: lat!,
        longitude: lng!,
        // Map budget values to match backend enum
        budget: preferences.budget === 'low' ? '$' :
                preferences.budget === 'medium' ? '$$' :
                preferences.budget === 'high' ? '$$$' : '$$' as RecommendationRequest['budget'],
      };

      const result = await apiService.getRecommendations(request);
      setRecommendations(result);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to get recommendations';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const toggleArrayItem = <T,>(array: T[], item: T): T[] => {
    return array.includes(item) 
      ? array.filter(i => i !== item)
      : [...array, item];
  };

  // Show recommendations if we have them
  if (recommendations && !loading) {
    return <RecommendationDisplay recommendations={recommendations} onClose={onClose} />;
  }

  // Show loading state
  if (loading) {
    return (
      <div className="text-center py-12">
        <Loader2 className="h-16 w-16 text-primary mx-auto mb-4 animate-spin" />
        <h3 className="text-2xl font-bold mb-2">Finding perfect restaurants...</h3>
        <p className="text-muted-foreground">This may take a moment while we analyze your preferences</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Set Your Preferences</h2>
        <p className="text-muted-foreground">
          Tell us what you&apos;re looking for and we&apos;ll find the perfect restaurant
        </p>
      </div>

      {/* Main Form */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          {/* Location */}
          <div className="space-y-3">
            <Label htmlFor="location" className="flex items-center gap-2 text-base font-semibold">
              <MapPin className="h-4 w-4" />
              Location
            </Label>
            <div className="flex gap-2">
              <Input
                id="location"
                placeholder="Enter city, address, or landmark"
                value={preferences.location}
                onChange={(e) => updatePreference('location', e.target.value)}
                className="flex-1"
              />
              <Button variant="outline" onClick={getCurrentLocation}>
                Use Current
              </Button>
            </div>
          </div>

          {/* Quick Essentials - Party Size, Budget, Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-semibold">
                <Users className="h-4 w-4" />
                Party Size
              </Label>
              <Select value={preferences.partySize?.toString()} onValueChange={(value) => updatePreference('partySize', parseInt(value))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1,2,3,4,5,6,7,8,9,10,11,12].map(size => (
                    <SelectItem key={size} value={size.toString()}>
                      {size} {size === 1 ? 'person' : 'people'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-semibold">
                <DollarSign className="h-4 w-4" />
                Budget
              </Label>
              <Select value={preferences.budget} onValueChange={(value) => updatePreference('budget', value as BudgetLevel)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">$ - Budget-friendly</SelectItem>
                  <SelectItem value="medium">$$ - Moderate</SelectItem>
                  <SelectItem value="high">$$$ - Upscale</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-semibold">
                <Utensils className="h-4 w-4" />
                Dining Mode
              </Label>
              <Select value={preferences.mode} onValueChange={(value) => updatePreference('mode', value as Preferences['mode'])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dine_out">🍽️ Dine out</SelectItem>
                  <SelectItem value="takeout">📦 Takeout</SelectItem>
                  <SelectItem value="delivery">🚚 Delivery</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* More Preferences Collapsible */}
          <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full">
                <ChevronDown className="h-4 w-4 mr-2" />
                More Preferences (Optional)
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-6 pt-4">
              <div className="space-y-3">
                <Label>Search radius: {preferences.maxDistance} km</Label>
                <Slider
                  value={[preferences.maxDistance!]}
                  onValueChange={(value) => updatePreference('maxDistance', value[0])}
                  max={50}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="space-y-3">
                <Label>Cuisine preferences</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {cuisineOptions.map(cuisine => (
                    <Button
                      key={cuisine}
                      variant={preferences.cuisinePreferences?.includes(cuisine) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updatePreference('cuisinePreferences', 
                        toggleArrayItem(preferences.cuisinePreferences || [], cuisine)
                      )}
                      className="capitalize text-xs"
                    >
                      {cuisine}
                    </Button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-3">
                <Label>Dietary restrictions</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {dietaryOptions.map(dietary => (
                    <Button
                      key={dietary}
                      variant={preferences.dietaryRestrictions?.includes(dietary) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updatePreference('dietaryRestrictions', 
                        toggleArrayItem(preferences.dietaryRestrictions || [], dietary)
                      )}
                      className="capitalize text-xs"
                    >
                      {dietary}
                    </Button>
                  ))}
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button 
          size="lg"
          onClick={handleGetRecommendations}
          disabled={!preferences.location || loading}
          className="h-14 px-8 text-lg font-semibold"
        >
          {loading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Zap className="mr-2 h-5 w-5" />
          )}
          Find Restaurants Now
        </Button>
      </div>
    </div>
  );
}