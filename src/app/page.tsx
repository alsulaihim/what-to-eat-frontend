'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles, Zap, Users, DollarSign, Clock, MapPin } from 'lucide-react';
import { AuthDialog } from '@/components/auth-dialog';
import { PreferenceFlow } from '@/components/preference-flow';
import { useAuth } from '@/contexts/auth-context';

export default function HomePage() {
  const { user } = useAuth();
  const [showPreferences, setShowPreferences] = useState(false);
  
  const isFirebaseConfigured = process.env.NEXT_PUBLIC_FIREBASE_API_KEY && 
    !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('your_firebase_api_key');

  const handleDecideNow = () => {
    if (user || !isFirebaseConfigured) {
      setShowPreferences(true);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">What to Eat</span>
            </div>
            {!isFirebaseConfigured && (
              <Badge variant="secondary" className="text-xs">
                Demo Mode
              </Badge>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-muted-foreground hidden sm:block">
                  {user.displayName || user.email}
                </span>
                <Button variant="ghost" size="sm" onClick={() => import('@/lib/firebase').then(({ logout }) => logout())}>
                  Sign out
                </Button>
              </div>
            ) : (
              <AuthDialog />
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative flex-1 flex items-center justify-center">
        <div className="container px-4 py-8">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="outline" className="mb-4">
              <Zap className="mr-2 h-3 w-3" />
              AI-Powered Decision Support
            </Badge>
            
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-4">
              Decide where to eat in{' '}
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                10 seconds
              </span>
            </h1>
            
            <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg mb-6">
              Stop scrolling endlessly. Our AI analyzes your preferences, location, and real-time social data 
              to recommend the perfect restaurant instantly.
            </p>
            
            <div className="flex flex-col items-center space-y-6 mb-8">
              <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
                <DialogTrigger asChild>
                  <Button 
                    size="lg" 
                    className="h-16 px-12 text-xl font-bold hover:scale-105 transition-transform duration-200 shadow-xl"
                    onClick={handleDecideNow}
                  >
                    <Sparkles className="mr-3 h-6 w-6" />
                    Decide Now
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center">
                      Let&apos;s find your perfect meal
                    </DialogTitle>
                  </DialogHeader>
                  <PreferenceFlow onClose={() => setShowPreferences(false)} />
                </DialogContent>
              </Dialog>
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-teal-500" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500" />
                </div>
                <span>Trusted by 10K+ users</span>
              </div>
            </div>

            {/* Social Proof */}
            <div className="grid grid-cols-3 gap-6 sm:gap-8 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">95%</div>
                <div className="text-sm text-muted-foreground">Match accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">10s</div>
                <div className="text-sm text-muted-foreground">Average decision time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">50K+</div>
                <div className="text-sm text-muted-foreground">Restaurants analyzed</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-8">
        <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
          How it works
        </h3>
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="text-center border-none shadow-lg hover:shadow-xl transition-shadow duration-200">
            <CardHeader>
              <MapPin className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle>Location-Based</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Find restaurants near you or search any location worldwide with precise distance filtering.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center border-none shadow-lg hover:shadow-xl transition-shadow duration-200">
            <CardHeader>
              <Users className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle>Personalized</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Tailored recommendations based on your party size, dietary restrictions, and cuisine preferences.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center border-none shadow-lg hover:shadow-xl transition-shadow duration-200">
            <CardHeader>
              <DollarSign className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle>Budget-Friendly</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Filter by your budget preferences from casual dining to fine dining experiences.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center border-none shadow-lg hover:shadow-xl transition-shadow duration-200">
            <CardHeader>
              <Clock className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle>Real-Time Data</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Powered by live Google Places data and social media trends for the most up-to-date recommendations.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-6 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} What to Eat. Powered by AI and real-time data.</p>
        </div>
      </footer>
    </div>
  );
}
