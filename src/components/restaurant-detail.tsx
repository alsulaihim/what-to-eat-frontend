'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  MapPin,
  Star,
  DollarSign,
  Clock,
  Phone,
  Globe,
  Navigation,
  ExternalLink,
  Utensils,
  Car,
  Bike,
  Truck,
  Coffee,
  Sun,
  Moon,
  Sunrise,
  Leaf,
  Heart,
  Calendar,
  Wifi,
  CreditCard,
  Accessibility,
  Dog,
  TreePine,
  Music,
  Baby,
  Wine,
  Beer,
  Image,
  MessageCircle,
  Users,
  TrendingUp,
  Zap
} from 'lucide-react';
import { Restaurant } from '@/lib/api';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onClose: () => void;
}

export function RestaurantDetail({ restaurant, onClose }: RestaurantDetailProps) {
  const formatDistance = (distance?: number) => {
    if (!distance) return '';
    return distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`;
  };

  const getPriceDisplay = (priceLevel?: string | number) => {
    if (!priceLevel) return '';
    if (typeof priceLevel === 'string') return priceLevel;
    return '$'.repeat(Math.max(1, Math.min(4, priceLevel)));
  };

  const getPriceLevelText = (priceLevel?: string | number) => {
    if (!priceLevel) return '';
    if (typeof priceLevel === 'string') {
      const count = priceLevel.length;
      switch (count) {
        case 1: return 'Budget-friendly';
        case 2: return 'Moderate';
        case 3: return 'Expensive';
        case 4: return 'Very Expensive';
        default: return '';
      }
    }
    switch (priceLevel) {
      case 1: return 'Budget-friendly';
      case 2: return 'Moderate';
      case 3: return 'Expensive';
      case 4: return 'Very Expensive';
      default: return '';
    }
  };

  const getConfidenceColor = (confidence?: number) => {
    if (!confidence) return 'bg-gray-500';
    if (confidence >= 80) return 'bg-green-500';
    if (confidence >= 60) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const getConfidenceText = (confidence?: number) => {
    if (!confidence) return 'Unknown match';
    if (confidence >= 80) return 'Excellent match';
    if (confidence >= 60) return 'Good match';
    return 'Fair match';
  };

  const platformButtons = [
    {
      name: 'Google Maps',
      url: restaurant.googleMapsUrl,
      icon: Navigation,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Yelp',
      url: restaurant.yelpUrl,
      icon: ExternalLink,
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      name: 'Uber Eats',
      url: restaurant.ubereatsUrl,
      icon: Car,
      color: 'bg-black hover:bg-gray-800'
    },
    {
      name: 'DoorDash',
      url: restaurant.doordashUrl,
      icon: Bike,
      color: 'bg-red-500 hover:bg-red-600'
    },
    {
      name: 'Grubhub',
      url: restaurant.grubhubUrl,
      icon: Truck,
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ].filter(platform => platform.url);

  return (
    <div className="space-y-6">
      {/* Restaurant Header */}
      <div className="space-y-4">
        {/* Photo Gallery */}
        {(restaurant.photoUrls?.length > 0 || restaurant.photoUrl) && (
          <div className="space-y-2">
            <div className="w-full h-48 rounded-lg overflow-hidden">
              <img
                src={restaurant.photoUrls?.[0] || restaurant.photoUrl}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>
            {restaurant.photoUrls && restaurant.photoUrls.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {restaurant.photoUrls.slice(1, 5).map((photoUrl, idx) => (
                  <div key={idx} className="aspect-square rounded overflow-hidden">
                    <img
                      src={photoUrl}
                      alt={`${restaurant.name} photo ${idx + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">{restaurant.name}</h2>
          
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {restaurant.rating && (
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="font-medium">{restaurant.rating}</span>
                <span className="text-muted-foreground">rating</span>
              </div>
            )}
            
            {restaurant.priceLevel && (
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4" />
                <span className="font-medium">{getPriceDisplay(restaurant.priceLevel)}</span>
                <span className="text-muted-foreground">• {getPriceLevelText(restaurant.priceLevel)}</span>
                {restaurant.priceRange && (
                  <span className="text-muted-foreground">• {restaurant.priceRange}</span>
                )}
              </div>
            )}
            
            {restaurant.distance && (
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>{formatDistance(restaurant.distance)} away</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <Separator />

      {/* Restaurant Details */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Address */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <MapPin className="mr-2 h-5 w-5" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{restaurant.address}</p>
            </CardContent>
          </Card>

          {/* Restaurant Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Utensils className="mr-2 h-5 w-5" />
                Restaurant Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cuisine Types */}
              {restaurant.cuisineTypes && restaurant.cuisineTypes.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Cuisine</p>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.cuisineTypes.map((cuisine, idx) => (
                      <Badge key={idx} variant="secondary" className="capitalize">
                        {cuisine.replace(/_/g, ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Business Status & Hours */}
              <div className="space-y-3">
                {restaurant.isOpenNow !== undefined && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Status</p>
                    <Badge
                      variant={restaurant.isOpenNow ? "default" : "secondary"}
                      className="flex items-center w-fit"
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      {restaurant.isOpenNow ? "Open Now" : "Closed"}
                    </Badge>
                  </div>
                )}

                {restaurant.businessStatus && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Business Status</p>
                    <p className="text-sm capitalize">{restaurant.businessStatus.toLowerCase()}</p>
                  </div>
                )}
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                {restaurant.phoneNumber && (
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <a href={`tel:${restaurant.phoneNumber}`} className="text-sm hover:underline">
                      {restaurant.phoneNumber}
                    </a>
                  </div>
                )}

                {restaurant.website && (
                  <div className="flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={restaurant.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:underline"
                    >
                      Website
                    </a>
                  </div>
                )}
              </div>

              {/* Editorial Summary */}
              {restaurant.editorialSummary && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">About</p>
                  <p className="text-sm">{restaurant.editorialSummary}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Opening Hours */}
          {restaurant.openingHours && restaurant.openingHours.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Clock className="mr-2 h-5 w-5" />
                  Opening Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  {restaurant.openingHours.map((hour, idx) => (
                    <p key={idx} className="text-sm font-mono">{hour}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Match Confidence */}
          {restaurant.confidence && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Match Quality</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{getConfidenceText(restaurant.confidence)}</span>
                  <span className="text-sm text-muted-foreground">{restaurant.confidence}%</span>
                </div>
                <Progress value={restaurant.confidence} className="h-3" />
              </CardContent>
            </Card>
          )}

          {/* Service Options */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Utensils className="mr-2 h-5 w-5" />
                Services
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                {restaurant.supportsDineIn && (
                  <div className="flex items-center space-x-2">
                    <Utensils className="h-4 w-4 text-green-600" />
                    <span>Dine-in</span>
                  </div>
                )}
                {restaurant.supportsTakeout && (
                  <div className="flex items-center space-x-2">
                    <Coffee className="h-4 w-4 text-blue-600" />
                    <span>Takeout</span>
                  </div>
                )}
                {restaurant.supportsDelivery && (
                  <div className="flex items-center space-x-2">
                    <Truck className="h-4 w-4 text-orange-600" />
                    <span>Delivery</span>
                  </div>
                )}
                {restaurant.supportsCurbsidePickup && (
                  <div className="flex items-center space-x-2">
                    <Car className="h-4 w-4 text-blue-600" />
                    <span>Curbside Pickup</span>
                  </div>
                )}
                {restaurant.acceptsReservations && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-purple-600" />
                    <span>Reservations</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Meal Times */}
          {(restaurant.servesBreakfast || restaurant.servesLunch || restaurant.servesDinner || restaurant.servesBrunch) && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Sun className="mr-2 h-5 w-5" />
                  Meal Times
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {restaurant.servesBreakfast && (
                    <div className="flex items-center space-x-2">
                      <Sunrise className="h-4 w-4 text-yellow-500" />
                      <span>Breakfast</span>
                    </div>
                  )}
                  {restaurant.servesLunch && (
                    <div className="flex items-center space-x-2">
                      <Sun className="h-4 w-4 text-orange-500" />
                      <span>Lunch</span>
                    </div>
                  )}
                  {restaurant.servesDinner && (
                    <div className="flex items-center space-x-2">
                      <Moon className="h-4 w-4 text-blue-500" />
                      <span>Dinner</span>
                    </div>
                  )}
                  {restaurant.servesBrunch && (
                    <div className="flex items-center space-x-2">
                      <Coffee className="h-4 w-4 text-brown-500" />
                      <span>Brunch</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Amenities */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Heart className="mr-2 h-5 w-5" />
                Amenities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {restaurant.servesVegetarianFood && (
                  <div className="flex items-center space-x-2">
                    <Leaf className="h-4 w-4 text-green-500" />
                    <span>Vegetarian</span>
                  </div>
                )}
                {restaurant.kidFriendly && (
                  <div className="flex items-center space-x-2">
                    <Baby className="h-4 w-4 text-pink-500" />
                    <span>Kid Friendly</span>
                  </div>
                )}
                {restaurant.outdoorSeating && (
                  <div className="flex items-center space-x-2">
                    <TreePine className="h-4 w-4 text-green-600" />
                    <span>Outdoor Seating</span>
                  </div>
                )}
                {restaurant.allowsDogs && (
                  <div className="flex items-center space-x-2">
                    <Dog className="h-4 w-4 text-brown-500" />
                    <span>Pet Friendly</span>
                  </div>
                )}
                {restaurant.liveMusic && (
                  <div className="flex items-center space-x-2">
                    <Music className="h-4 w-4 text-purple-500" />
                    <span>Live Music</span>
                  </div>
                )}
                {restaurant.servesBeer && (
                  <div className="flex items-center space-x-2">
                    <Beer className="h-4 w-4 text-amber-500" />
                    <span>Beer</span>
                  </div>
                )}
                {restaurant.servesWine && (
                  <div className="flex items-center space-x-2">
                    <Wine className="h-4 w-4 text-red-500" />
                    <span>Wine</span>
                  </div>
                )}
                {restaurant.servesCocktails && (
                  <div className="flex items-center space-x-2">
                    <Wine className="h-4 w-4 text-purple-500" />
                    <span>Cocktails</span>
                  </div>
                )}
                {restaurant.servesCoffee && (
                  <div className="flex items-center space-x-2">
                    <Coffee className="h-4 w-4 text-brown-600" />
                    <span>Coffee</span>
                  </div>
                )}
                {restaurant.servesDessert && (
                  <div className="flex items-center space-x-2">
                    <Heart className="h-4 w-4 text-pink-500" />
                    <span>Dessert</span>
                  </div>
                )}
                {restaurant.goodForGroups && (
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span>Group Friendly</span>
                  </div>
                )}
                {restaurant.goodForWatchingSports && (
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-orange-500" />
                    <span>Sports Bar</span>
                  </div>
                )}
                {restaurant.evChargeOptions && (
                  <div className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-green-500" />
                    <span>EV Charging</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Reasons for Recommendation */}
          {restaurant.reasons && restaurant.reasons.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Why We Recommend This</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {restaurant.reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm">
                      <span className="text-orange-500 mt-0.5 flex-shrink-0">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Reviews */}
          {restaurant.recentReviews && restaurant.recentReviews.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Recent Reviews
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {restaurant.recentReviews.slice(0, 3).map((review, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      {review.author_photo && (
                        <img
                          src={review.author_photo}
                          alt={review.author_name}
                          className="w-6 h-6 rounded-full"
                        />
                      )}
                      <span className="text-sm font-medium">{review.author_name}</span>
                      {review.rating && (
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-xs">{review.rating}</span>
                        </div>
                      )}
                    </div>
                    {review.text && (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {review.text}
                      </p>
                    )}
                    {review.relative_time && (
                      <p className="text-xs text-muted-foreground">{review.relative_time}</p>
                    )}
                    {idx < restaurant.recentReviews.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Platform Links */}
      {platformButtons.length > 0 && (
        <>
          <Separator />
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {platformButtons.map((platform) => {
                const IconComponent = platform.icon;
                return (
                  <Button
                    key={platform.name}
                    variant="outline"
                    className={`h-12 ${platform.color} text-white border-none hover:text-white`}
                    onClick={() => window.open(platform.url, '_blank')}
                  >
                    <IconComponent className="mr-2 h-4 w-4" />
                    {platform.name}
                  </Button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Footer Actions */}
      <div className="flex justify-end pt-4 border-t">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
}