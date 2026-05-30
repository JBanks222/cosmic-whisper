
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Stars, Sparkles, MessageSquare, Compass, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden lg:py-32">
          <div className="container px-4 mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 pulsate-soft">
                <Stars className="h-4 w-4" />
                <span>The Universe Awaits Your Question</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-headline leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary">
                Whispers from the Stars, <br /> Just for You
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Connect with our AI-powered psychic astrologers. Share your birth data and receive personalized guidance on love, career, and personal growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="rounded-full px-10 text-lg mystical-glow" asChild>
                  <Link href="/profile">Begin Your Journey</Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-10 text-lg border-primary/30 text-primary hover:bg-primary/5" asChild>
                  <Link href="/chat">Speak with a Psychic</Link>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Decorative Background Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        </section>

        {/* Features Section */}
        <section className="py-20 bg-card/30 border-y border-border/40">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Compass className="h-8 w-8 text-primary" />}
                title="Personalized Charts"
                description="Your readings are calculated using your unique birth date, time, and location for maximum accuracy."
              />
              <FeatureCard 
                icon={<MessageSquare className="h-8 w-8 text-secondary" />}
                title="Intuitive Chat"
                description="Our messenger interface makes talking to the cosmos as easy as texting a friend."
              />
              <FeatureCard 
                icon={<ShieldCheck className="h-8 w-8 text-primary" />}
                title="Private & Secure"
                description="Your conversations and profile data are stored securely and kept private at all times."
              />
            </div>
          </div>
        </section>

        {/* Testimony/Quote section */}
        <section className="py-20 text-center">
          <div className="container px-4 mx-auto">
            <blockquote className="max-w-4xl mx-auto italic">
              <p className="text-2xl md:text-3xl font-headline text-foreground mb-6">
                "The guidance I received felt deeply personal and remarkably accurate to my current life path. It's like having a compass for my soul."
              </p>
              <footer className="text-primary font-medium">— A Seeker's Journey</footer>
            </blockquote>
          </div>
        </section>
      </main>

      <footer className="py-10 border-t border-border/40 text-center">
        <div className="container px-4 mx-auto">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Cosmic Whisper. For entertainment purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="bg-background/50 border-border/40 hover:border-primary/40 transition-all duration-300">
      <CardContent className="pt-8 pb-6 text-center">
        <div className="mb-4 inline-flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-xl font-headline mb-3">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
