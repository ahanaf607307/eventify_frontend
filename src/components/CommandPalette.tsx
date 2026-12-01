'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useEvents, FALLBACK_EVENTS_LIST, EventData } from '@/hooks/useEvents';
import {
  Search,
  Calendar,
  Compass,
  Users,
  CreditCard,
  HelpCircle,
  Info,
  Mail,
  Shield,
  FileText,
  Sparkles,
  ArrowRight,
  X,
  CornerDownLeft,
  MapPin,
} from 'lucide-react';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface PaletteAction {
  id: string;
  group: 'Events' | 'Pages' | 'Categories';
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
}

const QUICK_PAGES: PaletteAction[] = [
  { id: 'pg-events', group: 'Pages', title: 'Explore All Events', subtitle: 'Filter by price, date, and category', href: '/events' },
  { id: 'pg-calendar', group: 'Pages', title: 'Event Calendar', subtitle: 'Interactive monthly schedule explorer', href: '/calendar' },
  { id: 'pg-organizers', group: 'Pages', title: 'Verified Organizers', subtitle: 'Follow top event hosts and studios', href: '/organizers' },
  { id: 'pg-pricing', group: 'Pages', title: 'Host Pricing & Calculator', subtitle: 'Plans and revenue payout estimator', href: '/pricing' },
  { id: 'pg-help', group: 'Pages', title: 'Help Center & FAQs', subtitle: 'Ticketing, refunds, and QR pass guides', href: '/help' },
  { id: 'pg-about', group: 'Pages', title: 'About Eventify', subtitle: 'Our story, mission, and global metrics', href: '/about' },
  { id: 'pg-contact', group: 'Pages', title: 'Contact Support', subtitle: '24/7 ticketing desk and global offices', href: '/contact' },
  { id: 'pg-privacy', group: 'Pages', title: 'Privacy Policy', subtitle: 'Data security and GDPR compliance', href: '/privacy' },
  { id: 'pg-terms', group: 'Pages', title: 'Terms & Conditions', subtitle: 'Admission, passes, and refund policies', href: '/terms' },
];

const QUICK_CATEGORIES: PaletteAction[] = [
  { id: 'cat-tech', group: 'Categories', title: 'Technology & AI', subtitle: 'Summits, hackathons, and keynotes', href: '/events?category=tech' },
  { id: 'cat-concert', group: 'Categories', title: 'Live Concerts', subtitle: 'Arena tours, DJ sets, and festivals', href: '/events?category=concert' },
  { id: 'cat-business', group: 'Categories', title: 'Business & Startups', subtitle: 'Founder masterclasses and demo days', href: '/events?category=business' },
  { id: 'cat-esports', group: 'Categories', title: 'Esports & Gaming', subtitle: 'Championship LAN finals and expos', href: '/events?category=esports' },
  { id: 'cat-workshop', group: 'Categories', title: 'Workshops & Bootcamps', subtitle: 'Hands-on engineering and craft labs', href: '/events?category=workshop' },
  { id: 'cat-design', group: 'Categories', title: 'Design & Creative', subtitle: 'UX conferences and motion showcases', href: '/events?category=design' },
];

function getPageIcon(id: string) {
  switch (id) {
    case 'pg-events':
      return <Compass className="w-4 h-4 text-indigo-400" />;
    case 'pg-calendar':
      return <Calendar className="w-4 h-4 text-violet-400" />;
    case 'pg-organizers':
      return <Users className="w-4 h-4 text-pink-400" />;
    case 'pg-pricing':
      return <CreditCard className="w-4 h-4 text-emerald-400" />;
    case 'pg-help':
      return <HelpCircle className="w-4 h-4 text-amber-400" />;
    case 'pg-about':
      return <Info className="w-4 h-4 text-sky-400" />;
    case 'pg-contact':
      return <Mail className="w-4 h-4 text-cyan-400" />;
    case 'pg-privacy':
      return <Shield className="w-4 h-4 text-slate-400" />;
    default:
      return <FileText className="w-4 h-4 text-slate-400" />;
  }
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { data: eventsRes } = useEvents({ limit: 30 });

  const eventsList: EventData[] = useMemo(() => {
    const apiEvents: EventData[] = eventsRes?.data?.length ? eventsRes.data : [];
    return apiEvents.length > 0 ? apiEvents : FALLBACK_EVENTS_LIST;
  }, [eventsRes]);

  const allItems: PaletteAction[] = useMemo(() => {
    const eventActions: PaletteAction[] = eventsList.map((evt) => ({
      id: `evt-${evt.id}`,
      group: 'Events',
      title: evt.title,
      subtitle: `${evt.location} • ${new Date(evt.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })}`,
      href: `/events/${evt.id}`,
      badge: evt.ticketPrice === 0 ? 'Free' : `BDT ${evt.ticketPrice.toLocaleString()}`,
    }));

    return [...eventActions, ...QUICK_PAGES, ...QUICK_CATEGORIES];
  }, [eventsList]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...allItems.filter((i) => i.group === 'Events').slice(0, 4),
        ...QUICK_PAGES.slice(0, 5),
        ...QUICK_CATEGORIES.slice(0, 3),
      ];
    }
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [open, onOpenChange]);

  // Reset state & focus input when opening
  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const navigateTo = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
      );
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      e.preventDefault();
      navigateTo(filteredItems[selectedIndex].href);
    }
  };

  if (!open) return null;

  const groups: Array<'Events' | 'Pages' | 'Categories'> = ['Events', 'Pages', 'Categories'];

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-2xl bg-slate-900 border border-white/15 rounded-3xl shadow-2xl shadow-black/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-5 h-5 text-indigo-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, venues, organizers, or jump to a page..."
            className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm md:text-base outline-none"
          />
          <button
            onClick={() => onOpenChange(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
            aria-label="Close quick search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-3">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <Sparkles className="w-8 h-8 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-300">
                No instant matches for &ldquo;{query}&rdquo;
              </p>
              <button
                onClick={() => navigateTo(`/events?search=${encodeURIComponent(query)}`)}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold cursor-pointer"
              >
                Search full event catalog <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {groups.map((group) => {
                const groupItems = filteredItems.filter((i) => i.group === group);
                if (groupItems.length === 0) return null;

                return (
                  <div key={group}>
                    <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {group}
                    </p>
                    <div className="flex flex-col gap-1">
                      {groupItems.map((item) => {
                        const globalIdx = filteredItems.findIndex((x) => x.id === item.id);
                        const isSelected = globalIdx === selectedIndex;

                        return (
                          <button
                            key={item.id}
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={() => navigateTo(item.href)}
                            className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-500/20 border border-indigo-500/40'
                                : 'border border-transparent hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-9 h-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center shrink-0">
                                {item.group === 'Events' ? (
                                  <MapPin className="w-4 h-4 text-indigo-400" />
                                ) : item.group === 'Pages' ? (
                                  getPageIcon(item.id)
                                ) : (
                                  <Sparkles className="w-4 h-4 text-violet-400" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-white truncate">
                                  {item.title}
                                </p>
                                <p className="text-xs text-slate-400 truncate">{item.subtitle}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {item.badge && (
                                <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-white/10 text-[11px] font-bold text-indigo-300">
                                  {item.badge}
                                </span>
                              )}
                              {isSelected && (
                                <CornerDownLeft className="w-3.5 h-3.5 text-indigo-400" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="px-5 py-3 bg-slate-950/80 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">↵</kbd>
              Open
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">ESC</kbd>
              Close
            </span>
          </div>
          <span className="font-semibold text-indigo-400">Eventify Quick Jump</span>
        </div>
      </div>
    </div>
  );
}
