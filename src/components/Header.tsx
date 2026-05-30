
"use client";

import Link from 'next/link';
import { Sparkles, Moon, User } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md border-border/40">
      <div className="container flex h-16 items-center justify-between px-4 mx-auto">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="bg-primary/20 p-2 rounded-full">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xl font-headline tracking-tight text-foreground">
            Cosmic Whisper
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link 
            href="/profile" 
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">My Profile</span>
          </Link>
          <div className="bg-muted p-2 rounded-full cursor-pointer hover:bg-muted/80 transition-colors">
            <Moon className="h-4 w-4 text-primary" />
          </div>
        </nav>
      </div>
    </header>
  );
}
