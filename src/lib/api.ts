const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3031';

interface RecommendationRequest {
  location: string;
  latitude: number;
  longitude: number;
  maxDistance?: number;
  includeTrending?: boolean;
  cuisinePreferences?: string[];
  dietaryRestrictions?: string[];
  budget?: '$' | '$$' | '$$$' | '$$$$';
  partySize?: number;
  mode?: 'dine_out' | 'delivery';
}

interface Restaurant {
  id: string;
  name: string;
  address: string;
  rating?: number;
  priceLevel?: string;
  priceRange?: string;
  cuisineTypes?: string[];
  distance?: number;
  confidence?: number;
  reasons?: string[];
  isTrending?: boolean;
  estimatedWaitTime?: number;

  // Rich business data
  phoneNumber?: string;
  website?: string;
  googleMapsUrl?: string;
  yelpUrl?: string;
  ubereatsUrl?: string;
  doordashUrl?: string;
  grubhubUrl?: string;
  editorialSummary?: string;
  businessStatus?: string;
  primaryType?: string;
  primaryTypeDisplay?: string;
  shortAddress?: string;

  // Photos
  photoUrls?: string[];
  photoUrl?: string; // Keep for backward compatibility

  // Hours and status
  isOpenNow?: boolean;
  openingHours?: string[];
  hoursToday?: string;

  // Service options
  supportsDelivery?: boolean;
  supportsTakeout?: boolean;
  supportsDineIn?: boolean;
  supportsCurbsidePickup?: boolean;
  acceptsReservations?: boolean;

  // Amenities and features
  paymentOptions?: any;
  parkingOptions?: any;
  accessibilityOptions?: any;
  allowsDogs?: boolean;
  outdoorSeating?: boolean;
  liveMusic?: boolean;
  kidFriendly?: boolean;
  servesBeer?: boolean;
  servesWine?: boolean;
  servesCocktails?: boolean;

  // Menu & Meal Information
  servesBreakfast?: boolean;
  servesLunch?: boolean;
  servesDinner?: boolean;
  servesBrunch?: boolean;
  servesVegetarianFood?: boolean;

  // Enhanced Food & Beverage Options
  servesCoffee?: boolean;
  servesDessert?: boolean;

  // Enhanced Atmosphere & Experience
  goodForChildren?: boolean;
  goodForGroups?: boolean;
  goodForWatchingSports?: boolean;

  // Additional Services
  evChargeOptions?: any;

  // Reviews
  recentReviews?: Array<{
    author_name?: string;
    author_photo?: string;
    rating?: number;
    text?: string;
    time?: string;
    relative_time?: string;
  }>;

  popularDishes?: string[];
  socialInsights?: {
    recentOrderTrends: string;
    popularTimes: string;
    crowdLevel: 'low' | 'medium' | 'high';
  };
}

interface RecommendationResponse {
  recommendations: Restaurant[];
  confidence: number;
  reasoning: string;
  location: string;
  criteria: Record<string, unknown>;
  timestamp: string;
}

class ApiService {
  private async getAuthToken(): Promise<string | null> {
    try {
      const { auth } = await import('@/lib/firebase');
      const user = auth.currentUser;
      if (user) {
        return await user.getIdToken();
      }
    } catch {
      console.warn('Firebase not configured properly, using development mode');
    }
    return null;
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    if (!response.ok) {
      // If we get 401 and no token, try development endpoints
      if (response.status === 401 && !token) {
        console.log('No auth token, trying development endpoints...');
        return this.makeDevRequest<T>(endpoint, options);
      }
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  private async makeDevRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    // Map production endpoints to development test endpoints
    let devEndpoint = endpoint;
    if (endpoint === '/api/recommendations') {
      devEndpoint = '/test/recommendations/test';
    } else if (endpoint.startsWith('/api/recommendations/trending')) {
      devEndpoint = endpoint.replace('/api/recommendations/trending', '/test/recommendations/trending-test');
    }

    const response = await fetch(`${API_BASE_URL}${devEndpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getRecommendations(request: RecommendationRequest): Promise<RecommendationResponse> {
    return this.makeRequest<RecommendationResponse>('/api/recommendations', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getTrendingRestaurants(location: string, radius = 10): Promise<Restaurant[]> {
    const queryParams = new URLSearchParams({
      location,
      radius: radius.toString(),
    });
    
    return this.makeRequest<Restaurant[]>(`/api/recommendations/trending?${queryParams}`);
  }

  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    return this.makeRequest<{ status: string; timestamp: string }>('/health');
  }
}

export const apiService = new ApiService();
export type { RecommendationRequest, Restaurant, RecommendationResponse };