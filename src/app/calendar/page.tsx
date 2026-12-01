'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useEvents, FALLBACK_EVENTS_LIST, EventData } from '@/hooks/useEvents';
import { useFavorites } from '@/context/FavoritesContext';
import { useToast } from '@/components/ui/toast';
import { getGoogleCalendarUrl } from '@/lib/calendar';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Heart,
  Sparkles,
  ExternalLink,
  CalendarPlus,
  Filter,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CATEGORY_COLORS: Record<string, string> = {
  tech: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  concert: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  business: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  esports: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  workshop: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  design: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
};

function getCategoryChipStyle(slug?: string): string {
  if (!slug) return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
  return CATEGORY_COLORS[slug.toLowerCase()] || 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
}

function formatDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getEventDateKey(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return formatDateKey(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export default function CalendarExplorerPage() {
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { data: eventsRes } = useEvents({ limit: 50 });

  const allEvents: EventData[] = useMemo(() => {
    const apiEvents: EventData[] = eventsRes?.data?.length ? eventsRes.data : [];
    return apiEvents.length > 0 ? apiEvents : FALLBACK_EVENTS_LIST;
  }, [eventsRes]);

  // Default calendar view to the month of the earliest upcoming event (Dec 2026) or today
  const initialDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, []);

  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState<string>(
    formatDateKey(initialDate.getFullYear(), initialDate.getMonth(), new Date().getDate())
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    allEvents.forEach((evt) => {
      const slug = evt.category?.slug || 'general';
      const name = evt.category?.name || 'General';
      if (!map.has(slug)) map.set(slug, name);
    });
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [allEvents]);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'ALL') return allEvents;
    return allEvents.filter((evt) => (evt.category?.slug || 'general') === selectedCategory);
  }, [allEvents, selectedCategory]);

  const eventsByDate = useMemo(() => {
    const grouped: Record<string, EventData[]> = {};
    filteredEvents.forEach((evt) => {
      const key = getEventDateKey(evt.date);
      if (!key) return;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(evt);
    });
    return grouped;
  }, [filteredEvents]);

  const monthEvents = useMemo(() => {
    const prefix = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-`;
    return filteredEvents
      .filter((evt) => getEventDateKey(evt.date).startsWith(prefix))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredEvents, currentYear, currentMonth]);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; dateKey: string | null }> = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push({ day: null, dateKey: null });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({ day, dateKey: formatDateKey(currentYear, currentMonth, day) });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, dateKey: null });
    }
    return cells;
  }, [currentYear, currentMonth]);

  const monthLabel = new Date(currentYear, currentMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const todayKey = useMemo(() => {
    const now = new Date();
    return formatDateKey(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const selectedDayEvents = eventsByDate[selectedDateKey] || [];

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const jumpToToday = () => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
    setSelectedDateKey(formatDateKey(now.getFullYear(), now.getMonth(), now.getDate()));
  };

  const jumpToNextEvent = () => {
    const sorted = [...filteredEvents].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    const next = sorted.find((e) => new Date(e.date).getTime() >= Date.now()) || sorted[0];
    if (!next) return;
    const d = new Date(next.date);
    setCurrentYear(d.getUTCFullYear());
    setCurrentMonth(d.getUTCMonth());
    setSelectedDateKey(formatDateKey(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-24">
      {/* Hero Banner */}
      <section className="relative py-16 px-6 border-b border-white/5 overflow-hidden">
        <div className="absolute -top-24 left-1/3 w-96 h-96 bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-violet-600/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-5">
              <CalendarIcon className="w-3.5 h-3.5" /> Interactive Schedule
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Event Calendar Explorer
            </h1>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              Plan your upcoming weekends, conferences, live concerts, and hands-on bootcamps across an interactive monthly view.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={jumpToToday}
              className="border-white/10 bg-slate-900/70 hover:bg-white/10 text-slate-200 rounded-xl cursor-pointer"
            >
              Today
            </Button>
            <Button
              onClick={jumpToNextEvent}
              className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:shadow-lg hover:shadow-indigo-500/20 text-white rounded-xl cursor-pointer"
            >
              <Sparkles className="w-4 h-4 mr-2" /> Next Scheduled Event
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 pt-10">
        {/* Category Filters & Stats */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                selectedCategory === 'ALL'
                  ? 'bg-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                  : 'bg-slate-900 text-slate-400 border-white/5 hover:border-white/15 hover:text-white'
              }`}
            >
              All ({allEvents.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                  selectedCategory === cat.slug
                    ? 'bg-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                    : 'bg-slate-900 text-slate-400 border-white/5 hover:border-white/15 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400 shrink-0">
            <span className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/5">
              <strong className="text-white">{monthEvents.length}</strong> events in {monthLabel.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Two-column layout: Calendar Grid + Day Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Calendar Grid */}
          <div className="lg:col-span-8 bg-slate-900/40 border border-white/5 rounded-3xl p-5 md:p-7 shadow-xl">
            {/* Month Controls */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                {monthLabel}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={goToPrevMonth}
                  aria-label="Previous month"
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={goToNextMonth}
                  aria-label="Next month"
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-2 mb-3">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-bold uppercase tracking-wider text-slate-500 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-2">
              {calendarCells.map((cell, idx) => {
                if (!cell.day || !cell.dateKey) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="min-h-[82px] md:min-h-[104px] rounded-2xl bg-slate-950/30 border border-white/[0.02]"
                    />
                  );
                }

                const dayEvents = eventsByDate[cell.dateKey] || [];
                const isSelected = cell.dateKey === selectedDateKey;
                const isToday = cell.dateKey === todayKey;

                return (
                  <button
                    key={cell.dateKey}
                    onClick={() => setSelectedDateKey(cell.dateKey!)}
                    className={`min-h-[82px] md:min-h-[104px] p-2 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer group ${
                      isSelected
                        ? 'bg-indigo-500/15 border-indigo-400/60 shadow-lg shadow-indigo-500/10'
                        : dayEvents.length > 0
                        ? 'bg-slate-900/80 border-white/10 hover:border-indigo-500/40'
                        : 'bg-slate-950/60 border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-xs md:text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center ${
                          isToday
                            ? 'bg-indigo-500 text-white'
                            : isSelected
                            ? 'text-indigo-300'
                            : 'text-slate-300 group-hover:text-white'
                        }`}
                      >
                        {cell.day}
                      </span>
                      {dayEvents.length > 0 && (
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                      )}
                    </div>

                    <div className="flex flex-col gap-1 mt-1 w-full overflow-hidden">
                      {dayEvents.slice(0, 2).map((evt) => (
                        <span
                          key={evt.id}
                          className={`block truncate text-[10px] font-semibold px-1.5 py-0.5 rounded border ${getCategoryChipStyle(
                            evt.category?.slug
                          )}`}
                        >
                          {evt.title}
                        </span>
                      ))}
                      {dayEvents.length > 2 && (
                        <span className="text-[10px] font-bold text-slate-400 pl-1">
                          +{dayEvents.length - 2} more
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Day / Month Highlights */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Selected Date Card */}
            <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                    Selected Date
                  </p>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    {new Date(`${selectedDateKey}T00:00:00Z`).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                  {selectedDayEvents.length} {selectedDayEvents.length === 1 ? 'Event' : 'Events'}
                </span>
              </div>

              {selectedDayEvents.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {selectedDayEvents.map((evt) => {
                    const saved = isFavorite(evt.id);
                    return (
                      <div
                        key={evt.id}
                        className="p-4 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-indigo-500/30 transition-all"
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getCategoryChipStyle(
                              evt.category?.slug
                            )}`}
                          >
                            {evt.category?.name || 'General'}
                          </span>
                          <button
                            onClick={() => {
                              toggleFavorite({
                                id: evt.id,
                                title: evt.title,
                                bannerUrl: evt.bannerUrl || undefined,
                                date: evt.date,
                                time: evt.time,
                                location: evt.location,
                                ticketPrice: evt.ticketPrice,
                                category: evt.category,
                              });
                              toast({
                                title: saved ? 'Removed from Wishlist' : 'Saved to Wishlist',
                                description: evt.title,
                              });
                            }}
                            className="p-1.5 rounded-full hover:bg-white/5 text-slate-400 hover:text-pink-400 cursor-pointer"
                            aria-label="Toggle wishlist"
                          >
                            <Heart className={`w-4 h-4 ${saved ? 'fill-pink-500 text-pink-500' : ''}`} />
                          </button>
                        </div>

                        <Link
                          href={`/events/${evt.id}`}
                          className="font-bold text-white hover:text-indigo-400 transition-colors line-clamp-2 mb-2 block"
                        >
                          {evt.title}
                        </Link>

                        <div className="flex flex-col gap-1.5 text-xs text-slate-400 mb-4">
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                            {evt.time}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                            <span className="truncate">{evt.location}</span>
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                          <span className="font-extrabold text-sm text-white">
                            {evt.ticketPrice === 0
                              ? 'Free Entry'
                              : `BDT ${evt.ticketPrice.toLocaleString()}`}
                          </span>
                          <div className="flex items-center gap-2">
                            <a
                              href={getGoogleCalendarUrl({
                                title: evt.title,
                                description: (evt.description || evt.about) || undefined,
                                location: evt.location,
                                date: evt.date,
                                time: evt.time,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-indigo-500 transition-colors"
                              title="Add to Google Calendar"
                            >
                              <CalendarPlus className="w-3.5 h-3.5" />
                            </a>
                            <Link
                              href={`/events/${evt.id}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold transition-colors"
                            >
                              Details <ExternalLink className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CalendarIcon className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-slate-300 mb-1">
                    No events scheduled on this date
                  </p>
                  <p className="text-xs text-slate-500 mb-4">
                    Select any highlighted date on the calendar or browse upcoming events below.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={jumpToNextEvent}
                    className="border-white/10 text-indigo-400 hover:bg-indigo-500/10 rounded-xl cursor-pointer"
                  >
                    Jump to Next Event
                  </Button>
                </div>
              )}
            </div>

            {/* Upcoming Events in Month */}
            <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white text-sm uppercase tracking-wider">
                  Schedule in {monthLabel.split(' ')[0]}
                </h3>
                <Link
                  href="/events"
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                >
                  Full Catalog <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {monthEvents.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {monthEvents.map((evt) => {
                    const key = getEventDateKey(evt.date);
                    const dayNum = new Date(evt.date).getUTCDate();
                    return (
                      <button
                        key={evt.id}
                        onClick={() => setSelectedDateKey(key)}
                        className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          selectedDateKey === key
                            ? 'bg-indigo-500/15 border-indigo-500/40'
                            : 'bg-slate-950/50 border-white/5 hover:border-white/15'
                        }`}
                      >
                        <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex flex-col items-center justify-center shrink-0">
                          <span className="text-[10px] font-bold uppercase text-indigo-400 leading-none">
                            {monthLabel.slice(0, 3)}
                          </span>
                          <span className="text-base font-extrabold text-white leading-tight">
                            {dayNum}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-white truncate">{evt.title}</p>
                          <p className="text-xs text-slate-400 truncate">{evt.location}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  No events in {monthLabel}. Use the month arrows to explore December 2026 &amp; January 2027 schedules.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
