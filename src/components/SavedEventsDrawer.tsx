'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFavorites } from '@/context/FavoritesContext';
import { 
  Heart, X, Trash2, Calendar, MapPin, ArrowRight, Sparkles 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface SavedEventsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SavedEventsDrawer({ open, onOpenChange }: SavedEventsDrawerProps) {
  const router = useRouter();
  const { favorites, removeFavorite, clearFavorites } = useFavorites();

  const handleSelectEvent = (id: string) => {
    onOpenChange(false);
    router.push(`/events/${id}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-slate-900 border-white/10 text-white p-0 overflow-hidden rounded-2xl shadow-2xl">
        <DialogHeader className="p-6 border-b border-white/5 flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
              <Heart className="w-4 h-4 fill-pink-500/30" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-white">Saved Events</DialogTitle>
              <p className="text-xs text-slate-400">
                {favorites.length} {favorites.length === 1 ? 'event' : 'events'} bookmarked
              </p>
            </div>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={clearFavorites}
              className="text-xs text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1 cursor-pointer pr-4"
              title="Clear all bookmarks"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear all
            </button>
          )}
        </DialogHeader>

        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-4 divide-y divide-white/5">
          {favorites.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-slate-800/60 border border-white/5 flex items-center justify-center text-slate-500 mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="text-base font-semibold text-white mb-1">Your wishlist is empty</h4>
              <p className="text-xs text-slate-400 max-w-xs mb-6">
                Discover trending concerts, conferences, and masterclasses, and tap the heart icon to save them here.
              </p>
              <Button
                onClick={() => {
                  onOpenChange(false);
                  router.push('/events');
                }}
                className="bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold rounded-xl"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Explore Events
              </Button>
            </div>
          ) : (
            favorites.map((event) => (
              <div key={event.id} className="pt-4 first:pt-0 flex gap-4 items-center group">
                <div 
                  onClick={() => handleSelectEvent(event.id)}
                  className="w-20 h-20 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0 cursor-pointer border border-white/5 relative"
                >
                  <img
                    src={event.bannerUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000'}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000';
                    }}
                  />
                </div>

                <div className="flex-grow min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400 truncate">
                      {event.category?.name || 'Event'}
                    </span>
                    <button
                      onClick={() => removeFavorite(event.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                      title="Remove from favorites"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h4
                    onClick={() => handleSelectEvent(event.id)}
                    className="text-sm font-bold text-white hover:text-indigo-400 truncate cursor-pointer transition-colors"
                  >
                    {event.title}
                  </h4>

                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-indigo-400" />
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1 truncate max-w-[120px]">
                      <MapPin className="w-3 h-3 text-indigo-400" />
                      {event.location.split(',')[0]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                    <span className="text-xs font-bold text-emerald-400">
                      {event.ticketPrice > 0
                        ? new Intl.NumberFormat('en-BD', {
                            style: 'currency',
                            currency: 'BDT',
                            minimumFractionDigits: 0,
                          }).format(event.ticketPrice)
                        : 'Free Entry'}
                    </span>

                    <Button
                      size="sm"
                      onClick={() => handleSelectEvent(event.id)}
                      className="h-7 px-3 text-xs bg-indigo-500 hover:bg-indigo-600 rounded-lg cursor-pointer"
                    >
                      Book Pass <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
