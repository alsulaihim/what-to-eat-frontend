'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Star, 
  DollarSign, 
  Clock, 
  Phone, 
  Globe, 
  Navigation,
  ExternalLink,
  Sparkles,
  RefreshCw,
  TrendingUp,
  Users,
  ThumbsUp,
  Zap,
  Target
} from 'lucide-react';
import { RecommendationResponse, Restaurant } from '@/lib/api';
import { RestaurantDetail } from '@/components/restaurant-detail';

interface RecommendationDisplayProps {
  recommendations: RecommendationResponse;
  onClose: () => void;
}

export function RecommendationDisplay({ recommendations, onClose }: RecommendationDisplayProps) {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  const formatDistance = (distance?: number) => {
    if (!distance) return '';
    return distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`;
  };

  const getPriceDisplay = (priceLevel?: string | number) => {
    if (!priceLevel) return '';
    if (typeof priceLevel === 'string') return priceLevel;
    return '$'.repeat(Math.max(1, Math.min(4, priceLevel)));
  };

  const getConfidenceColor = (confidence?: number) => {
    if (!confidence) return 'bg-gray-500';
    if (confidence >= 95) return 'bg-green-500';
    if (confidence >= 80) return 'bg-green-400';
    if (confidence >= 60) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const getConfidenceText = (confidence?: number) => {
    if (!confidence) return 'Unknown';
    if (confidence >= 95) return 'Perfect match';
    if (confidence >= 80) return 'Excellent match';
    if (confidence >= 60) return 'Good match';
    return 'Fair match';
  };

  const getConfidenceIcon = (confidence?: number) => {
    if (!confidence) return null;
    if (confidence >= 95) return <Target className="h-3 w-3" />;
    if (confidence >= 80) return <Zap className="h-3 w-3" />;
    if (confidence >= 60) return <ThumbsUp className="h-3 w-3" />;
    return <Star className="h-3 w-3" />;
  };

  // Generate social validation insights
  const generateSocialValidation = (restaurant: Restaurant, index: number) => {
    const insights = [];
    
    // Trending indicator
    if (restaurant.confidence && restaurant.confidence >= 85) {
      insights.push(`${restaurant.cuisineType || 'This cuisine'} trending +40% locally`);
    }
    
    // Social proof
    if (index === 0) {
      insights.push("Most popular choice for similar groups");
    }
    
    // Time-based insights
    const hour = new Date().getHours();
    if (hour >= 17 && hour <= 20) {
      insights.push("Peak dinner time - book ahead recommended");
    }
    
    // Rating-based insights
    if (restaurant.rating && restaurant.rating >= 4.5) {
      insights.push("Highly rated by recent visitors");
    }
    
    return insights;
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Sparkles className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-bold">Perfect Matches Found!</h2>
        </div>
        
        {/* Enhanced Confidence Display */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center space-x-2 bg-primary/5 px-4 py-2 rounded-full border">
            <div className={`h-3 w-3 rounded-full ${getConfidenceColor(recommendations.confidence)}`} />
            {getConfidenceIcon(recommendations.confidence)}
            <span className="font-semibold">
              {recommendations.confidence}% {getConfidenceText(recommendations.confidence)}
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{recommendations.recommendations.length} options</span>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span>Live data</span>
            </div>
          </div>
        </div>

        {recommendations.reasoning && (
          <div className="max-w-2xl mx-auto bg-primary/5 border border-primary/20 p-4 rounded-lg">
            <div className="flex items-start space-x-2">
              <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium mb-1">AI Analysis</p>
                <p className="text-sm text-muted-foreground">{recommendations.reasoning}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recommendations Grid */}
      <div className="grid gap-4 max-h-[60vh] overflow-y-auto">
        {recommendations.recommendations.map((restaurant, index) => (
          <Card
            key={restaurant.id}
            className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
            onClick={() => setSelectedRestaurant(restaurant)}
          >
            {/* Restaurant Photo */}
            {(restaurant.photoUrls?.length > 0 || restaurant.photoUrl) && (
              <div className="relative h-48 w-full">
                <img
                  src={restaurant.photoUrls?.[0] || restaurant.photoUrl}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
                {restaurant.confidence && (
                  <div className="absolute top-2 left-2 bg-black/70 rounded-md px-2 py-1">
                    <div className="flex items-center space-x-1">
                      {getConfidenceIcon(restaurant.confidence)}
                      <span className="text-xs font-medium text-white">
                        {restaurant.confidence}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <CardTitle className="text-lg">{restaurant.name}</CardTitle>
                    {!(restaurant.photoUrls?.length > 0 || restaurant.photoUrl) && (
                      <Badge variant="secondary" className="text-xs">
                        #{index + 1}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    {restaurant.rating && (
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{restaurant.rating}</span>
                      </div>
                    )}
                    
                    {restaurant.priceLevel && (
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-4 w-4" />
                        <span>{getPriceDisplay(restaurant.priceLevel)}</span>
                      </div>
                    )}
                    
                    {restaurant.distance && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{formatDistance(restaurant.distance)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {restaurant.confidence && !(restaurant.photoUrls?.length > 0 || restaurant.photoUrl) && (
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-1 mb-1">
                      {getConfidenceIcon(restaurant.confidence)}
                      <span className="text-xs font-medium">
                        {restaurant.confidence}%
                      </span>
                    </div>
                    <div className="w-20">
                      <Progress value={restaurant.confidence} className="h-2" />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {getConfidenceText(restaurant.confidence)}
                    </div>
                  </div>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{restaurant.address}</p>
                </div>
                
                <div className="flex items-center space-x-2 flex-wrap gap-2">
                  {restaurant.cuisineTypes && restaurant.cuisineTypes.length > 0 && (
                    restaurant.cuisineTypes.slice(0, 2).map((cuisine, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs capitalize">
                        {cuisine.replace(/_/g, ' ')}
                      </Badge>
                    ))
                  )}

                  {/* Service Options */}
                  {restaurant.isOpenNow !== undefined && (
                    <Badge
                      variant={restaurant.isOpenNow ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {restaurant.isOpenNow ? "Open Now" : "Closed"}
                    </Badge>
                  )}

                  {restaurant.supportsDelivery && (
                    <Badge variant="outline" className="text-xs">
                      🚚 Delivery
                    </Badge>
                  )}

                  {restaurant.supportsTakeout && (
                    <Badge variant="outline" className="text-xs">
                      🥡 Takeout
                    </Badge>
                  )}

                  {restaurant.supportsCurbsidePickup && (
                    <Badge variant="outline" className="text-xs">
                      🚗 Curbside Pickup
                    </Badge>
                  )}

                  {restaurant.acceptsReservations && (
                    <Badge variant="outline" className="text-xs">
                      📞 Reservations
                    </Badge>
                  )}
                  
                  {/* Enhanced Service & Amenity Badges */}
                  {restaurant.servesBreakfast && (
                    <Badge variant="outline" className="text-xs">
                      🌅 Breakfast
                    </Badge>
                  )}

                  {restaurant.servesLunch && (
                    <Badge variant="outline" className="text-xs">
                      🌞 Lunch
                    </Badge>
                  )}

                  {restaurant.servesDinner && (
                    <Badge variant="outline" className="text-xs">
                      🌙 Dinner
                    </Badge>
                  )}

                  {restaurant.servesBrunch && (
                    <Badge variant="outline" className="text-xs">
                      🥐 Brunch
                    </Badge>
                  )}

                  {restaurant.servesVegetarianFood && (
                    <Badge variant="outline" className="text-xs">
                      🌱 Vegetarian
                    </Badge>
                  )}

                  {restaurant.servesCoffee && (
                    <Badge variant="outline" className="text-xs">
                      ☕ Coffee
                    </Badge>
                  )}

                  {restaurant.servesDessert && (
                    <Badge variant="outline" className="text-xs">
                      🧁 Dessert
                    </Badge>
                  )}

                  {restaurant.goodForGroups && (
                    <Badge variant="outline" className="text-xs">
                      👥 Group Friendly
                    </Badge>
                  )}

                  {restaurant.goodForWatchingSports && (
                    <Badge variant="outline" className="text-xs">
                      📺 Sports Bar
                    </Badge>
                  )}

                  {restaurant.outdoorSeating && (
                    <Badge variant="outline" className="text-xs">
                      🏡 Outdoor Seating
                    </Badge>
                  )}

                  {restaurant.kidFriendly && (
                    <Badge variant="outline" className="text-xs">
                      👶 Kid Friendly
                    </Badge>
                  )}

                  {restaurant.allowsDogs && (
                    <Badge variant="outline" className="text-xs">
                      🐕 Pet Friendly
                    </Badge>
                  )}

                  {/* Social Validation Badges */}
                  {generateSocialValidation(restaurant, index).slice(0, 1).map((insight, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs flex items-center space-x-1">
                      {insight.includes('trending') && <TrendingUp className="h-3 w-3" />}
                      {insight.includes('popular') && <Users className="h-3 w-3" />}
                      {insight.includes('time') && <Clock className="h-3 w-3" />}
                      {insight.includes('rated') && <ThumbsUp className="h-3 w-3" />}
                      <span className="hidden sm:inline">{insight}</span>
                      <span className="sm:hidden">{insight.length > 20 ? insight.substring(0, 20) + '...' : insight}</span>
                    </Badge>
                  ))}
                </div>
                
                {restaurant.reasons && restaurant.reasons.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Why this match:</p>
                    <ul className="text-xs text-muted-foreground space-y-0.5">
                      {restaurant.reasons.slice(0, 2).map((reason, idx) => (
                        <li key={idx} className="flex items-start space-x-1">
                          <span className="text-orange-500 mt-0.5">•</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Quick Action Buttons */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 pt-2">
                  {restaurant.phoneNumber && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`tel:${restaurant.phoneNumber}`, '_self');
                      }}
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                  )}

                  {restaurant.googleMapsUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(restaurant.googleMapsUrl, '_blank');
                      }}
                    >
                      <Navigation className="h-3 w-3 mr-1" />
                      Directions
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRestaurant(restaurant);
                    }}
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-center pt-4 border-t space-y-2 sm:space-y-0">
        <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
          <RefreshCw className="mr-2 h-4 w-4" />
          New Search
        </Button>
        
        <div className="text-xs text-muted-foreground text-center">
          <p className="hidden sm:block">Recommendations generated at {new Date(recommendations.timestamp).toLocaleString()}</p>
          <p className="sm:hidden">Generated at {new Date(recommendations.timestamp).toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Restaurant Detail Dialog */}
      <Dialog open={!!selectedRestaurant} onOpenChange={() => setSelectedRestaurant(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedRestaurant?.name}</DialogTitle>
          </DialogHeader>
          {selectedRestaurant && (
            <RestaurantDetail 
              restaurant={selectedRestaurant} 
              onClose={() => setSelectedRestaurant(null)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}