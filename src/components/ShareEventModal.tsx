'use client';

import React, { useState } from 'react';
import { 
  Share2, Copy, Check, MessageSquare, Globe, Send, MessageCircle 
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/toast';

interface ShareEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: {
    title: string;
    description?: string;
    location?: string;
  };
}

export default function ShareEventModal({ open, onOpenChange, event }: ShareEventModalProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `Check out "${event.title}" on Eventify!`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: 'Link Copied!',
        description: 'Event link has been copied to your clipboard.',
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({
        title: 'Copy failed',
        description: 'Please copy the link directly from the input box.',
        variant: 'destructive',
      });
    }
  };

  const shareOptions = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/20',
      action: () => {
        window.open(
          `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
          '_blank'
        );
      },
    },
    {
      name: 'X (Twitter)',
      icon: Send,
      color: 'bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border-sky-500/20',
      action: () => {
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
          '_blank'
        );
      },
    },
    {
      name: 'LinkedIn',
      icon: Globe,
      color: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border-blue-500/20',
      action: () => {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
          '_blank'
        );
      },
    },
    {
      name: 'Facebook',
      icon: Share2,
      color: 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border-indigo-500/20',
      action: () => {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
          '_blank'
        );
      },
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-slate-900 border-white/10 text-white p-6 rounded-2xl shadow-2xl">
        <DialogHeader className="mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-white">Share This Event</DialogTitle>
              <p className="text-xs text-slate-400">Invite friends, colleagues, and team members</p>
            </div>
          </div>
        </DialogHeader>

        {/* Social Share Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {shareOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.name}
                onClick={opt.action}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${opt.color}`}
              >
                <Icon className="w-4 h-4" />
                <span>Share via {opt.name}</span>
              </button>
            );
          })}
        </div>

        {/* Copy Link input */}
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            Or copy event URL
          </label>
          <div className="flex gap-2">
            <Input
              readOnly
              value={shareUrl}
              className="bg-slate-950 border-white/10 text-slate-300 text-xs rounded-xl"
            />
            <Button
              onClick={copyToClipboard}
              className={`rounded-xl px-4 flex items-center gap-1.5 transition-all text-xs cursor-pointer ${
                copied ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-500 hover:bg-indigo-600'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
