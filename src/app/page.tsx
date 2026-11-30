'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEvents, EventCategory } from '@/hooks/useEvents';
import { useCategories } from '@/hooks/useCategories';
import { useFavorites } from '@/context/FavoritesContext';
import { useToast } from '@/components/ui/toast';
import { 
  Search, Globe, Tag, Calendar, Clock, MapPin, Ticket, UserCheck, Star, 
  Heart, Sparkles, ShieldCheck, Zap, Bell, CheckCircle2, ChevronRight, 
  HelpCircle, ChevronDown, Mail, Send, Award
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const DEFAULT_FEATURED_EVENTS = [
  {
    id: 'evt-ai-summit-2026',
    title: 'Global AI & Deep Tech Leadership Summit 2026',
    category: { name: 'Technology' },
    bannerUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000',
    date: '2026-12-15T09:00:00.000Z',
    time: '09:30 AM - 05:00 PM',
    location: 'Bangabandhu International Conference Centre (BICC), Dhaka',
    ticketPrice: 2500,
    status: 'UPCOMING',
    isFeatured: true,
  },
  {
    id: 'evt-neon-music-fest',
    title: 'Echoes Neon Horizon Music Festival & DJ Arena',
    category: { name: 'Concert' },
    bannerUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000',
    date: '2026-12-22T17:00:00.000Z',
    time: '05:00 PM - 11:30 PM',
    location: 'Army Stadium, Banani, Dhaka',
    ticketPrice: 1800,
    status: 'UPCOMING',
    isFeatured: true,
  },
  {
    id: 'evt-founders-masterclass',
    title: 'NextGen Startup Founders & Venture Masterclass',
    category: { name: 'Business' },
    bannerUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1000',
    date: '2026-12-28T10:00:00.000Z',
    time: '10:00 AM - 04:00 PM',
    location: 'Radisson Blu Water Garden, Airport Road, Dhaka',
    ticketPrice: 3500,
    status: 'UPCOMING',
    isFeatured: true,
  },
  {
    id: 'evt-esports-championship',
    title: 'Apex Champions Grand Finals & Gaming Expo',
    category: { name: 'Esports' },
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000',
    date: '2027-01-08T14:00:00.000Z',
    time: '02:00 PM - 09:00 PM',
    location: 'ICCB Hall 4, Bashundhara, Dhaka',
    ticketPrice: 850,
    status: 'UPCOMING',
    isFeatured: true,
  },
  {
    id: 'evt-cloud-devops-bootcamp',
    title: 'Kubernetes, Cloud Architecture & DevOps Hands-on',
    category: { name: 'Workshop' },
    bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000',
    date: '2027-01-14T09:00:00.000Z',
    time: '09:00 AM - 06:00 PM',
    location: 'The Westin Dhaka, Gulshan 2',
    ticketPrice: 4200,
    status: 'UPCOMING',
    isFeatured: true,
  },
  {
    id: 'evt-creative-design-conf',
    title: 'DesignCraft Global UX, Product & Motion Conference',
    category: { name: 'Design' },
    bannerUrl: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000',
    date: '2027-01-20T11:00:00.000Z',
    time: '11:00 AM - 06:30 PM',
    location: 'Sheraton Dhaka, Banani',
    ticketPrice: 1500,
    status: 'UPCOMING',
    isFeatured: true,
  },
];

const DEFAULT_CATEGORIES: EventCategory[] = [
  { id: 'cat-tech', name: 'Technology & AI', slug: 'tech' },
  { id: 'cat-music', name: 'Live Concerts', slug: 'concert' },
  { id: 'cat-business', name: 'Business & Startups', slug: 'business' },
  { id: 'cat-esports', name: 'Esports & Gaming', slug: 'esports' },
  { id: 'cat-workshops', name: 'Workshops & Bootcamps', slug: 'workshop' },
  { id: 'cat-design', name: 'Design & Creative', slug: 'design' },
  { id: 'cat-sports', name: 'Championships', slug: 'sports' },
  { id: 'cat-comedy', name: 'Standup Comedy', slug: 'comedy' },
];

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  
  // Queries
  const { data: categoriesData } = useCategories();
  const { data: featuredEventsRes, isLoading: eventsLoading } = useEvents({ isFeatured: true, limit: 6 });

  const executeSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/events?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/events');
    }
  };

  const selectCategory = (slug: string) => {
    router.push(`/events?category=${encodeURIComponent(slug)}`);
  };

  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      toast({
        title: 'Valid email required',
        description: 'Please enter a valid email address to receive event alerts.',
        variant: 'destructive',
      });
      return;
    }
    setNewsletterSubscribed(true);
    toast({
      title: 'Successfully Subscribed!',
      description: `We'll send curated event drops and early-bird discounts to ${newsletterEmail}.`,
    });
  };

  const faqs = [
    {
      q: 'How does the digital QR entry pass work?',
      a: 'Once your booking is confirmed, Eventify generates a cryptographically secured boarding pass with a dynamic QR code. You can present it directly from your phone screen or print the PDF at the venue gate for instant flash check-in.',
    },
    {
      q: 'Can I bookmark events before purchasing?',
      a: 'Yes! Simply click the heart icon on any event card across the catalog or homepage. Your saved events are preserved in your personal wishlist so you can revisit and book anytime.',
    },
    {
      q: 'Can I add event dates directly to my calendar?',
      a: 'Absolutely! On any event details or confirmed pass page, tap "Add to Calendar" to export the schedule to Google Calendar, Apple Calendar, or Outlook (.ics) in one click.',
    },
    {
      q: 'What payment methods are supported?',
      a: 'We accept international credit/debit cards, mobile financial services (bKash, Nagad), and online banking with bank-grade 256-bit SSL encryption.',
    },
    {
      q: 'What is the refund policy for cancelled events?',
      a: 'If an organizer reschedules or cancels an event, full refunds are processed automatically back to your original payment method within 3 to 5 business days.',
    },
  ];

  const categories = categoriesData && categoriesData.length > 0 ? categoriesData : DEFAULT_CATEGORIES;
  const apiEvents = featuredEventsRes?.data || [];
  const events = apiEvents.length > 0 ? apiEvents : DEFAULT_FEATURED_EVENTS;

  const totalEventsDisplay = Math.max(events.length, 48);
  const totalCategoriesDisplay = Math.max(categories.length, 12);

  return (
    <div>
      {/* Hero Banner Section */}
      <section className="relative py-32 px-6 text-center overflow-hidden">
        {/* Background Image overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 bg-no-repeat"
          style={{ backgroundImage: "url('/assets/images/hero-banner.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Discover 2026's Premier Global Experiences
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] max-w-3xl">
            Experience More. <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Live The Moment.
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Discover premium live concerts, tech summits, esports tournaments, and interactive masterclasses. Book VIP passes in seconds.
          </p>

          {/* Search Box */}
          <div className="w-full max-w-2xl p-2 bg-slate-900/60 border border-white/5 rounded-2xl backdrop-blur-xl flex flex-col sm:flex-row gap-2 shadow-2xl">
            <div className="flex-grow flex items-center gap-2 px-3">
              <Search className="w-5 h-5 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search by title, artist, tech topic, venue..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && executeSearch()}
                className="bg-transparent border-0 text-white placeholder-slate-500 focus-visible:ring-0 focus-visible:ring-offset-0 w-full"
              />
            </div>
            <Button 
              onClick={executeSearch}
              className="bg-indigo-500 hover:bg-indigo-600 px-6 py-6 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
            >
              Find Events
            </Button>
          </div>

          {/* Categories Pill Horizontal Scroll */}
          <div className="w-full max-w-3xl mt-12 flex gap-3 overflow-x-auto py-2 no-scrollbar">
            <button 
              onClick={() => router.push('/events')}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-white/5 text-slate-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 rounded-full font-semibold text-sm transition-all whitespace-nowrap cursor-pointer shadow-sm"
            >
              <Globe className="w-4 h-4" /> All Categories
            </button>
            
            {categories?.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => selectCategory(cat.slug)}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-white/5 text-slate-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 rounded-full font-semibold text-sm transition-all whitespace-nowrap cursor-pointer shadow-sm"
              >
                {cat.iconUrl ? (
                  <img src={cat.iconUrl} alt={cat.name} className="w-4 h-4 object-contain" />
                ) : (
                  <Tag className="w-4 h-4 text-indigo-400" />
                )}
                {cat.name}
              </button>
            ))}
          </div>

          {/* Metrics Counter */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 w-full max-w-4xl mt-16 border-t border-white/5 pt-12">
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                {totalEventsDisplay}+
              </h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Live Events</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                {totalCategoriesDisplay}+
              </h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Categories</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                2,400+
              </h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Tickets Sold</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-1">4.9/5</h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">User Satisfaction</p>
            </div>
          </div>

        </div>
      </section>

      {/* Featured / Trending Events section */}
      <section className="py-24 bg-slate-900/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" /> Curated Selections
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Trending Events</h2>
              <p className="text-slate-400 text-sm max-w-xl mt-1">
                Explore the most sought-after live festivals, technology keynotes, and masterclasses happening right now.
              </p>
            </div>
            <Button 
              variant="outline" 
              className="border-white/10 hover:bg-white/5 hover:border-indigo-500/50 cursor-pointer" 
              onClick={() => router.push('/events')}
            >
              Browse All Events <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventsLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="bg-slate-900/60 border-white/5 overflow-hidden flex flex-col h-[400px]">
                  <Skeleton className="h-52 w-full rounded-none bg-slate-800" />
                  <CardContent className="p-6 flex-grow flex flex-col gap-3">
                    <Skeleton className="h-4 w-1/3 bg-slate-800" />
                    <Skeleton className="h-6 w-3/4 bg-slate-800" />
                    <Skeleton className="h-4 w-1/2 mt-2 bg-slate-800" />
                  </CardContent>
                </Card>
              ))
            ) : events.length === 0 ? (
              <div className="col-span-3 text-center py-16 text-slate-500 font-medium bg-slate-900/20 rounded-2xl border border-white/5">
                No trending events found right now. Check back soon!
              </div>
            ) : (
              events.map((evt: any) => {
                const banner = evt.bannerUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000';
                const favorited = isFavorite(evt.id);

                return (
                  <Card 
                    key={evt.id} 
                    className="bg-slate-900/40 border-white/5 overflow-hidden flex flex-col h-full hover:-translate-y-2 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 group relative"
                  >
                    <div className="relative h-52 bg-slate-800 overflow-hidden">
                      <img 
                        src={banner} 
                        alt={evt.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000'; }}
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-indigo-500 text-white rounded-full shadow-lg">
                        {evt.status}
                      </span>

                      {/* Wishlist Heart Toggle */}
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
                        className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-white hover:text-pink-400 transition-colors shadow-lg cursor-pointer"
                        title={favorited ? 'Remove bookmark' : 'Bookmark event'}
                      >
                        <Heart className={`w-4 h-4 ${favorited ? 'fill-pink-500 text-pink-500' : ''}`} />
                      </button>
                    </div>

                    <CardContent className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">
                            {evt.category?.name || 'General'}
                          </span>
                          {evt.isFeatured && (
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> Featured
                            </span>
                          )}
                        </div>

                        <h3 
                          onClick={() => router.push(`/events/${evt.id}`)}
                          className="text-xl font-bold text-white mb-4 line-clamp-2 cursor-pointer group-hover:text-indigo-400 transition-colors"
                        >
                          {evt.title}
                        </h3>

                        <div className="flex flex-col gap-2.5 text-slate-400 text-sm mb-6">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-indigo-400 flex-shrink-0" /> 
                            <span>{new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-indigo-400 flex-shrink-0" /> 
                            <span>{evt.time}</span>
                          </div>
                          <div className="flex items-center gap-2 truncate">
                            <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" /> 
                            <span className="truncate">{evt.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/5 pt-4">
                        <div>
                          <span className="text-xs text-slate-400 block font-medium">Starting from</span>
                          <span className="text-xl font-extrabold text-white">
                            {evt.ticketPrice > 0 
                              ? `${new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(evt.ticketPrice)}` 
                              : 'Free Entry'}
                          </span>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-indigo-500 hover:bg-indigo-600 font-semibold px-4 cursor-pointer shadow-md shadow-indigo-500/20" 
                          onClick={() => router.push(`/events/${evt.id}`)}
                        >
                          Book Pass
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Categories Showcase Grid */}
      {categories && categories.length > 0 && (
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 block">
                Diverse Interests
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Explore by Category</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Find experiences tuned to your passions, whether you're building software, listening to live concerts, or competing in esports.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => selectCategory(cat.slug)}
                  className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/40 hover:bg-slate-900/80 transition-all duration-300 cursor-pointer group flex flex-col items-center text-center shadow-lg"
                >
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all">
                    {cat.iconUrl ? (
                      <img src={cat.iconUrl} alt={cat.name} className="w-7 h-7 object-contain" />
                    ) : (
                      <Tag className="w-6 h-6 text-indigo-400" />
                    )}
                  </div>
                  <h3 className="font-bold text-white text-base group-hover:text-indigo-400 transition-colors mb-1">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors flex items-center gap-1">
                    Discover events <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Eventify Section */}
      <section className="py-24 bg-slate-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2 block">
              Built for Modern Attendees
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Why Choose Eventify</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We eliminated long queues, fraudulent scalpers, and paper tickets with a high-speed verification engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 flex flex-col items-start hover:border-indigo-500/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Instant QR Entry</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Scan your gate pass directly on phones in 0.3 seconds. Zero waiting, zero paper prints required.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 flex flex-col items-start hover:border-indigo-500/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">100% Verified Tickets</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Every ticket is cryptographically signed and tied to your verified profile. Eliminating duplicates.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 flex flex-col items-start hover:border-indigo-500/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-5">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Wishlist & Calendar Sync</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Save events with one click and export seamlessly to Google Calendar, Apple Calendar, and Outlook.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 flex flex-col items-start hover:border-indigo-500/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-5">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Organizer Dashboard</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Real-time booking revenue analytics, QR camera scanner check-in, and instant attendee messaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">How Eventify Works</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              A 3-step seamless flow designed to help you discover, purchase, and verify event passes in absolute comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-slate-900/20 border-white/5 p-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-bold flex items-center justify-center text-lg mb-6 shadow-inner">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Discover & Filter</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Browse through dozens of curated global events, filtering by interest, price, date, and location.
              </p>
            </Card>
            <Card className="bg-slate-900/20 border-white/5 p-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-bold flex items-center justify-center text-lg mb-6 shadow-inner">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant VIP Booking</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Select your preferred pass tiers, choose seats, and pay instantly through secured payment gateways.
              </p>
            </Card>
            <Card className="bg-slate-900/20 border-white/5 p-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-bold flex items-center justify-center text-lg mb-6 shadow-inner">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Scan & Enter Gate</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Receive your digital Boarding Pass with dynamic QR. Present at entrance security for single-second access.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Section */}
      <section id="faq" className="py-24 bg-slate-900/20 border-y border-white/5 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 block flex items-center justify-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Frequently Asked Questions</h2>
            <p className="text-slate-400 text-sm">
              Everything you need to know about purchasing tickets, refunds, and admission.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index} 
                  className="rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-sm overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between text-white font-semibold text-base hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180 text-indigo-400' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-purple-950/60 border border-white/10 p-8 md:p-14 text-center relative shadow-2xl backdrop-blur-xl">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-6 h-6" />
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Never Miss An Exclusive Drop
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Join 20,000+ attendees receiving weekly secret pass releases, speaker announcements, and early bird discounts.
          </p>

          {newsletterSubscribed ? (
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5" /> You're on the VIP list! Watch your inbox.
            </div>
          ) : (
            <form onSubmit={handleSubscribeNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="bg-slate-950/80 border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-5"
              />
              <Button 
                type="submit" 
                className="bg-indigo-500 hover:bg-indigo-600 font-semibold px-6 py-5 rounded-xl flex-shrink-0 cursor-pointer shadow-lg shadow-indigo-500/25"
              >
                Subscribe <Send className="w-4 h-4 ml-2" />
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
