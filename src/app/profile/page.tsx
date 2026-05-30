
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, MapPin, Clock, CalendarIcon, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { UserProfile } from '@/lib/types';

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    birthday: '',
    birthTime: '',
    birthPlace: '',
  });

  useEffect(() => {
    const saved = localStorage.getItem('cosmic_profile');
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse profile", e);
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('cosmic_profile', JSON.stringify(profile));
    toast({
      title: "Profile Saved",
      description: "Your astrological data has been synchronized with the stars.",
    });
    router.push('/chat');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container max-w-2xl px-4 py-12 mx-auto">
        <Card className="border-border/40 bg-card/50 backdrop-blur-sm overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
          <CardHeader className="text-center pt-10">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">Astrological Profile</CardTitle>
            <CardDescription className="text-muted-foreground">
              Provide your birth details to receive accurate cosmic guidance.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input 
                  id="name" 
                  placeholder="The stars know you as..."
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  required
                  className="bg-background/50 border-border/60 focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="birthday">Birth Date</Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="birthday" 
                      type="date"
                      value={profile.birthday}
                      onChange={(e) => setProfile({...profile, birthday: e.target.value})}
                      required
                      className="pl-10 bg-background/50 border-border/60 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthTime">Birth Time</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="birthTime" 
                      type="time"
                      value={profile.birthTime}
                      onChange={(e) => setProfile({...profile, birthTime: e.target.value})}
                      required
                      className="pl-10 bg-background/50 border-border/60 focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthPlace">Birth Place</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="birthPlace" 
                    placeholder="City, Country"
                    value={profile.birthPlace}
                    onChange={(e) => setProfile({...profile, birthPlace: e.target.value})}
                    required
                    className="pl-10 bg-background/50 border-border/60 focus:border-primary"
                  />
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 px-1">
                  We use location to calculate the exact alignment of planets at your birth.
                </p>
              </div>

              <Button type="submit" className="w-full mt-8 rounded-full h-12 text-lg mystical-glow">
                <Save className="mr-2 h-5 w-5" />
                Synchronize Profile
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
