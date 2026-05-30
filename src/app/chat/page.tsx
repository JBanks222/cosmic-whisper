"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { UserProfile, ChatMessage } from '@/lib/types';
import { aiPsychicConsultation } from '@/ai/flows/ai-psychic-consultation-flow';
import { cn } from '@/lib/utils';

export default function ChatPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasTriggeredFollowUp, setHasTriggeredFollowUp] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Load profile and initial state
  useEffect(() => {
    const savedProfile = localStorage.getItem('cosmic_profile');
    if (!savedProfile) {
      router.push('/profile');
      return;
    }
    setProfile(JSON.parse(savedProfile));

    const savedHistory = localStorage.getItem('cosmic_chat_history');
    if (savedHistory) {
      setMessages(JSON.parse(savedHistory));
    } else {
      const greeting: ChatMessage = {
        id: 'initial',
        role: 'psychic',
        text: "Welcome, seeker. I am tuned to the celestial patterns surrounding your path. How can I guide you today?",
        timestamp: Date.now(),
      };
      setMessages([greeting]);
    }
  }, [router]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Persistence
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('cosmic_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  // Idle Follow-up Logic
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    
    // Clear existing timer
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

    // If last message was from psychic and we haven't sent a follow-up for this turn yet
    if (lastMessage?.role === 'psychic' && !isTyping && !hasTriggeredFollowUp) {
      idleTimerRef.current = setTimeout(() => {
        triggerFollowUp();
      }, 20000); // 20 seconds of silence
    }

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [messages, isTyping, hasTriggeredFollowUp]);

  const triggerFollowUp = async (userExplicitRequest?: string) => {
    if (isTyping || !profile) return;

    setIsTyping(true);
    setHasTriggeredFollowUp(true);

    try {
      const result = await aiPsychicConsultation({
        ...profile,
        message: userExplicitRequest || "...",
        isFollowUp: true,
      });

      const psychicMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'psychic',
        text: result.response,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, psychicMessage]);
    } catch (error) {
      console.error("Follow-up error", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || !profile || isTyping) return;

    // Reset follow-up state for new conversation turn
    setHasTriggeredFollowUp(false);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: trimmedInput,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Check if user is asking to "say more" or "go on"
    const isContinueRequest = /^(go on|say more|continue|tell me more)/i.test(trimmedInput);

    try {
      const result = await aiPsychicConsultation({
        ...profile,
        message: trimmedInput,
        isFollowUp: isContinueRequest
      });

      const psychicMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'psychic',
        text: result.response,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, psychicMessage]);
    } catch (error) {
      console.error("Consultation error", error);
      const errorMessage: ChatMessage = {
        id: 'error',
        role: 'psychic',
        text: "The cosmic signals are slightly blurred at the moment. Please try again in a moment.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    if (confirm("Clear your consultation history?")) {
      localStorage.removeItem('cosmic_chat_history');
      window.location.reload();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      <Header />
      
      <main className="flex-1 overflow-y-auto px-4 py-6 md:px-0">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <RefreshCw className="h-3 w-3" />
              <span>Current Session</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Messages are guided by {profile?.name}'s birth chart
            </p>
          </div>

          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={cn(
                "flex w-full mb-4 message-appear",
                msg.role === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <div 
                className={cn(
                  "max-w-[85%] md:max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                  msg.role === 'user' 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-card border border-border/40 text-foreground rounded-tl-none"
                )}
              >
                {msg.text}
                <div className={cn(
                  "text-[10px] mt-1.5 opacity-60",
                  msg.role === 'user' ? "text-right" : "text-left"
                )}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start message-appear">
              <div className="bg-card border border-border/40 p-4 rounded-2xl rounded-tl-none">
                <div className="flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce"></div>
                  <span className="text-[10px] text-muted-foreground ml-2 font-medium uppercase tracking-widest">
                    {hasTriggeredFollowUp ? "Thinking deeper..." : "Consulting the Stars"}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      <div className="bg-card/50 border-t border-border/40 backdrop-blur-sm p-4 md:pb-8">
        <div className="max-w-3xl mx-auto flex gap-2 items-end">
          <div className="relative flex-1">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the cosmos..."
              className="resize-none pr-12 min-h-[50px] max-h-[150px] bg-background/50 border-border/60 focus-visible:ring-primary rounded-xl"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <Button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon" 
              className="absolute right-2 bottom-2 h-9 w-9 rounded-full shadow-lg transition-transform active:scale-95"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={clearChat}
            className="text-muted-foreground hover:text-destructive rounded-full"
            title="Clear Chat"
          >
            <AlertCircle className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-[10px] text-center text-muted-foreground mt-3 max-w-lg mx-auto">
          Seeker, the universe provides patterns, not certainties. Walk your path with mindfulness.
        </p>
      </div>
    </div>
  );
}
