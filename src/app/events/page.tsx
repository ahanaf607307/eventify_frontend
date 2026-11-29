'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEvents } from '@/hooks/useEvents';
import { useCategories } from '@/hooks/useCategories';
import { useFavorites } from '@/context/FavoritesContext';
import { useToast } from '@/components/ui/toast';
import ShareEventModal from '@/components/ShareEventModal';
import { 
  Calendar, Clock, MapPin, Search, ChevronLeft, ChevronRight, SlidersHorizontal, 
  LayoutGrid, List, Heart, Share2, X, RotateCcw, Tag, Sparkles 
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

function EventsCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();

  // Search Param Initializer States
  const [search, setSearch] = useState<string>(searchParams.get('search') ?? '');
  const [category, setCategory] = useState<string>(searchParams.get('category') ?? '');
  const [priceMax, setPriceMax] = useState<number>(10000);
  const [date, setDate] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('date-asc');
  const [page, setPage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Share modal state
  const [shareEvent, setShareEvent] = useState<{ title: string; location?: string } | null>(null);

  const limit = viewMode === 'list' ? 8 : 6;

  // React to URL Changes
  useEffect(() => {
    setSearch(searchParams.get('search') ?? '');
    setCategory(searchParams.get('category') ?? '');
  }, [searchParams]);

  // Categories query
  const { data: categories } = useCategories();

  // Map sort filter to API format
  let sortParam = 'date';
  if (sortBy === 'date-desc') {
    sortParam = '-createdAt';
  } else if (sortBy === 'price-asc') {
    sortParam = 'ticketPrice';
  } else if (sortBy === 'price-desc') {
    sortParam = '-ticketPrice';
  }

  // API query params
  const queryParams: any = {
    page,
    limit,
    searchTerm: search.trim() || undefined,
    categoryId: category && category !== 'ALL' ? category : undefined,
    status: status && status !== 'ALL' ? status : undefined,
    sort: sortParam,
  };

  if (priceMax !== 10000) {
    queryParams.maxPrice = priceMax;
  }
  if (date) {
    queryParams.date = new Date(date).toISOString();
  }

  // Events query
  const { data: eventsRes, isLoading, refetch } = useEvents(queryParams);

  const applyFilters = () => {
    setPage(1);
    refetch();
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('');
    setPriceMax(10000);
    setDate('');
    setStatus('');
    setSortBy('date-asc');
    setPage(1);
    
    // Clear URL parameters
    router.push('/events');
  };

  const selectedCategoryName = categories?.find(c => c.id === category || c.slug === category)?.name;

  const hasActiveFilters = Boolean(
    search || 
    (category && category !== 'ALL') || 
    priceMax !== 10000 || 
    date || 
    (status && status !== 'ALL')
  );

  const events = eventsRes?.data || [];
  const meta = eventsRes?.meta || { total: 0, totalPages: 1 };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10">
        
        {/* Left Filters Sidebar */}
        <aside className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 h-fit sticky top-24 backdrop-blur-xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-indigo-400" /> Filters
            </h3>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>

          <div className="flex flex-col gap-6">
            {/* Search Keyword */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Search Keyword</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input 
                  placeholder="Title, location, venue..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
                  className="pl-9 bg-slate-950/60 border-white/5 text-white"
                />
              </div>
            </div>

            {/* Category selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event Category</label>
              <Select value={category || 'ALL'} onValueChange={(val) => setCategory(val ?? '')}>
                <SelectTrigger className="bg-slate-950 border-white/5 text-white">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/10 text-slate-300">
                  <SelectItem value="ALL">All Categories</SelectItem>
                  {categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Max slider & Presets */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Ticket Price Max</span>
                <span className="text-indigo-400 font-bold">
                  {priceMax === 10000 ? 'Any Price' : `${new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(priceMax)}`}
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="10000" 
                step="250" 
                value={priceMax} 
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500 mt-2"
              />
              {/* Quick price presets */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[
                  { label: 'Free', val: 0 },
                  { label: '< ৳1k', val: 1000 },
                  { label: '< ৳3k', val: 3000 },
                  { label: 'All', val: 10000 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setPriceMax(preset.val)}
                    className={`text-[11px] px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                      priceMax === preset.val
                        ? 'bg-indigo-500 text-white border-indigo-500 font-bold'
                        : 'bg-slate-950/60 text-slate-400 border-white/5 hover:border-white/20'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Event Date picker */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event Date</label>
              <Input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                className="bg-slate-950/60 border-white/5 text-white"
              />
            </div>

            {/* Event Status selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event Status</label>
              <Select value={status || 'ALL'} onValueChange={(val) => setStatus(val ?? '')}>
                <SelectTrigger className="bg-slate-950 border-white/5 text-white">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/10 text-slate-300">
                  <SelectItem value="ALL">All Statuses</SelectItem>
                  <SelectItem value="UPCOMING">Upcoming</SelectItem>
                  <SelectItem value="ONGOING">Ongoing</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Apply & Reset Buttons */}
            <div className="flex flex-col gap-2.5 mt-2">
              <Button onClick={applyFilters} className="bg-indigo-500 hover:bg-indigo-600 font-semibold cursor-pointer">
                Apply Filters
              </Button>
              <Button onClick={resetFilters} variant="secondary" className="border-white/5 hover:bg-white/5 text-white cursor-pointer">
                Reset All
              </Button>
            </div>

          </div>
        </aside>

        {/* Right Event Catalog view */}
        <main>
          {/* Header controls bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Explore Events</h2>
              <p className="text-slate-400 text-xs mt-1">
                {isLoading ? 'Searching events...' : `Showing ${events.length} of ${meta.total || 0} events`}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* View Mode Toggle: Grid vs List */}
              <div className="flex items-center bg-slate-900 border border-white/5 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 whitespace-nowrap hidden md:inline">Sort:</span>
                <Select value={sortBy} onValueChange={(val) => { setSortBy(val ?? 'date-asc'); setPage(1); }}>
                  <SelectTrigger className="w-[170px] bg-slate-900/60 border-white/5 text-white text-xs">
                    <SelectValue placeholder="Date (Upcoming)" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/10 text-slate-300">
                    <SelectItem value="date-asc">Date (Upcoming First)</SelectItem>
                    <SelectItem value="date-desc">Date (Newest Created)</SelectItem>
                    <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                    <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs text-slate-500 font-semibold">Active Filters:</span>
              {search && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300">
                  Keyword: "{search}"
                  <X className="w-3.5 h-3.5 hover:text-rose-400 cursor-pointer" onClick={() => { setSearch(''); applyFilters(); }} />
                </span>
              )}
              {selectedCategoryName && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
                  {selectedCategoryName}
                  <X className="w-3.5 h-3.5 hover:text-rose-400 cursor-pointer" onClick={() => { setCategory(''); applyFilters(); }} />
                </span>
              )}
              {priceMax < 10000 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300">
                  Max: ৳{priceMax}
                  <X className="w-3.5 h-3.5 hover:text-rose-400 cursor-pointer" onClick={() => { setPriceMax(10000); applyFilters(); }} />
                </span>
              )}
              {status && status !== 'ALL' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300">
                  Status: {status}
                  <X className="w-3.5 h-3.5 hover:text-rose-400 cursor-pointer" onClick={() => { setStatus(''); applyFilters(); }} />
                </span>
              )}
            </div>
          )}

          {/* Catalog Listing */}
          {isLoading ? (
            <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 gap-8" : "flex flex-col gap-4"}>
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="bg-slate-900/60 border-white/5 overflow-hidden flex flex-col h-[380px]">
                  <Skeleton className="h-48 w-full rounded-none bg-slate-800" />
                  <CardContent className="p-6 flex-grow flex flex-col gap-3">
                    <Skeleton className="h-4 w-1/3 bg-slate-800" />
                    <Skeleton className="h-6 w-3/4 bg-slate-800" />
                    <Skeleton className="h-4 w-1/2 mt-2 bg-slate-800" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/20 border border-white/5 rounded-2xl p-8">
              <Search className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No events match your criteria</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto mb-6">
                Try widening your price limit or clearing active category filters to explore more events.
              </p>
              <Button onClick={resetFilters} className="bg-indigo-500 hover:bg-indigo-600 rounded-xl">
                Reset All Filters
              </Button>
            </div>
          ) : viewMode === 'grid' ? (
            /* GRID VIEW */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {events.map((evt: any) => {
                const banner = evt.bannerUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000';
                const favorited = isFavorite(evt.id);

                return (
                  <Card 
                    key={evt.id} 
                    className="bg-slate-900/40 border-white/5 overflow-hidden flex flex-col h-full hover:-translate-y-1.5 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 group relative"
                  >
                    <div className="relative h-48 bg-slate-800 overflow-hidden">
                      <img 
                        src={banner} 
                        alt={evt.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000'; }}
                      />
                      <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full shadow-md ${
                        evt.status === 'UPCOMING' ? 'bg-indigo-500 text-white' : (evt.status === 'ONGOING' ? 'bg-cyan-500 text-white' : 'bg-emerald-500 text-white')
                      }`}>
                        {evt.status}
                      </span>

                      {/* Top right quick actions */}
                      <div className="absolute top-4 right-4 flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShareEvent({ title: evt.title, location: evt.location });
                          }}
                          className="p-2 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-white hover:text-indigo-400 transition-colors shadow-lg cursor-pointer"
                          title="Share event"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite({
                              id: evt.id,
                              title: evt.title,
                              bannerUrl: evt.bannerUrl,
                              date: evt.date,
                              time: evt.time,
                              location: evt.location,
                              ticketPrice: evt.ticketPrice,
                              category: evt.category,
                            });
                            toast({
                              title: favorited ? 'Removed from Wishlist' : 'Saved to Wishlist!',
                              description: favorited ? `Removed "${evt.title}"` : `Added "${evt.title}" to your saved events.`,
                            });
                          }}
                          className="p-2 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-white hover:text-pink-400 transition-colors shadow-lg cursor-pointer"
                          title={favorited ? 'Remove bookmark' : 'Bookmark event'}
                        >
                          <Heart className={`w-4 h-4 ${favorited ? 'fill-pink-500 text-pink-500' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <CardContent className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-bold text-pink-400 uppercase tracking-wider block mb-2">
                          {evt.category?.name || 'General'}
                        </span>
                        <h3 
                          onClick={() => router.push(`/events/${evt.id}`)}
                          className="text-xl font-bold text-white mb-4 line-clamp-2 cursor-pointer group-hover:text-indigo-400 transition-colors"
                        >
                          {evt.title}
                        </h3>
                        <div className="flex flex-col gap-2.5 text-slate-400 text-sm mb-6">
                          <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-indigo-400 flex-shrink-0" /> {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                          <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-indigo-400 flex-shrink-0" /> {evt.time}</div>
                          <div className="flex items-center gap-2 truncate"><MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" /> <span className="truncate">{evt.location}</span></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/5 pt-4">
                        <span className="text-xl font-extrabold text-white">
                          {evt.ticketPrice > 0 ? `${new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(evt.ticketPrice)}` : 'Free Entry'}
                        </span>
                        <Button size="sm" className="bg-indigo-500 hover:bg-indigo-600 font-semibold cursor-pointer" onClick={() => router.push(`/events/${evt.id}`)}>
                          Book Pass
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            /* LIST VIEW */
            <div className="flex flex-col gap-4">
              {events.map((evt: any) => {
                const banner = evt.bannerUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000';
                const favorited = isFavorite(evt.id);

                return (
                  <div
                    key={evt.id}
                    className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:shadow-xl hover:shadow-indigo-500/5"
                  >
                    <div className="flex items-center gap-5 w-full md:w-auto">
                      <div 
                        onClick={() => router.push(`/events/${evt.id}`)}
                        className="w-28 h-24 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0 cursor-pointer"
                      >
                        <img
                          src={banner}
                          alt={evt.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000';
                          }}
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-pink-400 block mb-1">
                          {evt.category?.name || 'General'}
                        </span>
                        <h3
                          onClick={() => router.push(`/events/${evt.id}`)}
                          className="text-lg font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors truncate max-w-md"
                        >
                          {evt.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 mt-2">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                            {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-indigo-400" />
                            {evt.time}
                          </span>
                          <span className="flex items-center gap-1 truncate max-w-[180px]">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                            {evt.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-5 w-full md:w-auto border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-slate-500 uppercase block font-bold">Pass Price</span>
                        <span className="text-lg font-extrabold text-white">
                          {evt.ticketPrice > 0
                            ? new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(evt.ticketPrice)
                            : 'Free'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            toggleFavorite({
                              id: evt.id,
                              title: evt.title,
                              bannerUrl: evt.bannerUrl,
                              date: evt.date,
                              time: evt.time,
                              location: evt.location,
                              ticketPrice: evt.ticketPrice,
                              category: evt.category,
                            });
                            toast({
                              title: favorited ? 'Removed from Wishlist' : 'Saved to Wishlist!',
                              description: favorited ? `Removed "${evt.title}"` : `Added "${evt.title}" to saved events.`,
                            });
                          }}
                          className="p-2.5 rounded-xl border border-white/5 hover:border-pink-500/30 text-slate-400 hover:text-pink-400 bg-slate-950/60 transition-colors cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 ${favorited ? 'fill-pink-500 text-pink-500' : ''}`} />
                        </button>

                        <Button
                          onClick={() => router.push(`/events/${evt.id}`)}
                          className="bg-indigo-500 hover:bg-indigo-600 font-semibold px-4 cursor-pointer"
                        >
                          Book Pass
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {!isLoading && meta.totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              <Button 
                variant="secondary" 
                size="icon" 
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="bg-slate-900 border border-white/5 text-slate-400 hover:bg-indigo-500 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              {Array.from({ length: meta.totalPages }).map((_, idx) => (
                <Button 
                  key={idx}
                  variant="secondary"
                  onClick={() => setPage(idx + 1)}
                  className={`w-10 h-10 rounded-lg text-sm font-semibold cursor-pointer ${
                    page === idx + 1 ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/25' : 'bg-slate-900 border border-white/5 text-slate-400 hover:bg-white/5'
                  }`}
                >
                  {idx + 1}
                </Button>
              ))}

              <Button 
                variant="secondary" 
                size="icon" 
                disabled={page === meta.totalPages}
                onClick={() => setPage(page + 1)}
                className="bg-slate-900 border border-white/5 text-slate-400 hover:bg-indigo-500 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          )}
        </main>

      </div>

      {/* Share Modal */}
      {shareEvent && (
        <ShareEventModal
          open={Boolean(shareEvent)}
          onOpenChange={(open) => !open && setShareEvent(null)}
          event={shareEvent}
        />
      )}
    </div>
  );
}

export default function EventsCatalog() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-6 py-24 text-center text-slate-400">
        Loading events explorer catalog...
      </div>
    }>
      <EventsCatalogContent />
    </Suspense>
  );
}
