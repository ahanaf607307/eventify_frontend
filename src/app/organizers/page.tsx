'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/ui/toast';
import {
  BadgeCheck,
  Search,
  Users,
  Calendar,
  Star,
  MapPin,
  UserPlus,
  UserCheck,
  Sparkles,
  ArrowRight,
  Building2,
  Globe,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface OrganizerProfile {
  id: string;
  name: string;
  tagline: string;
  bio: string;
  category: string;
  categorySlug: string;
  city: string;
  verified: boolean;
  rating: number;
  eventsHosted: number;
  totalAttendees: number;
  baseFollowers: number;
  avatarBg: string;
  initials: string;
  coverImage: string;
  featuredEventId: string;
  specialties: string[];
}

const ORGANIZERS_CATALOG: OrganizerProfile[] = [
  {
    id: 'org-deeptech-collective',
    name: 'DeepTech Collective Asia',
    tagline: 'Flagship AI Summits & Developer Conferences',
    bio: 'Curating executive AI symposiums, cloud engineering summits, and hands-on systems workshops across Dhaka, Singapore, and Bengaluru.',
    category: 'Technology & AI',
    categorySlug: 'tech',
    city: 'Dhaka & Singapore',
    verified: true,
    rating: 4.9,
    eventsHosted: 42,
    totalAttendees: 28500,
    baseFollowers: 6420,
    avatarBg: 'from-indigo-500 to-blue-600',
    initials: 'DC',
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000',
    featuredEventId: 'evt-ai-summit-2026',
    specialties: ['AI Research', 'Keynotes', 'Tech Expos'],
  },
  {
    id: 'org-echoes-live',
    name: 'Echoes Live Entertainment',
    tagline: 'Stadium Concerts & Immersive Audio Festivals',
    bio: 'Full-scale concert production house specializing in spatial sound arenas, international DJ lineups, and multi-stage outdoor music festivals.',
    category: 'Live Concerts',
    categorySlug: 'concert',
    city: 'Dhaka',
    verified: true,
    rating: 4.8,
    eventsHosted: 65,
    totalAttendees: 145000,
    baseFollowers: 18900,
    avatarBg: 'from-pink-500 to-rose-600',
    initials: 'EL',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000',
    featuredEventId: 'evt-neon-music-fest',
    specialties: ['Live Concerts', 'DJ Arenas', 'VIP Lounges'],
  },
  {
    id: 'org-nextgen-ventures',
    name: 'NextGen Venture Network',
    tagline: 'Founder Masterclasses & Angel Demo Days',
    bio: 'Connecting high-growth startup founders with regional VC partners, angel syndicates, and global enterprise operators.',
    category: 'Business & Startups',
    categorySlug: 'business',
    city: 'Dhaka & London',
    verified: true,
    rating: 4.9,
    eventsHosted: 31,
    totalAttendees: 9200,
    baseFollowers: 4850,
    avatarBg: 'from-emerald-500 to-teal-600',
    initials: 'NV',
    coverImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1000',
    featuredEventId: 'evt-founders-masterclass',
    specialties: ['Pitch Nights', 'Fundraising', 'Executive Mixers'],
  },
  {
    id: 'org-apex-arena',
    name: 'Apex Arena Esports',
    tagline: 'Championship LAN Finals & Gaming Festivals',
    bio: 'Official tournament operator producing national esports leagues, LAN arena broadcasts, cosplay showcases, and hardware expos.',
    category: 'Esports & Gaming',
    categorySlug: 'esports',
    city: 'Dhaka',
    verified: true,
    rating: 4.7,
    eventsHosted: 27,
    totalAttendees: 54000,
    baseFollowers: 14200,
    avatarBg: 'from-violet-500 to-purple-600',
    initials: 'AA',
    coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000',
    featuredEventId: 'evt-esports-championship',
    specialties: ['LAN Finals', 'Cosplay', 'Gaming Hardware'],
  },
  {
    id: 'org-cloudnative-guild',
    name: 'CloudNative Guild Labs',
    tagline: 'Intensive DevOps & Architecture Bootcamps',
    bio: 'Practitioner-led technical bootcamps focused on Kubernetes, observability, distributed databases, and site reliability engineering.',
    category: 'Workshops & Bootcamps',
    categorySlug: 'workshop',
    city: 'Dhaka & Remote',
    verified: true,
    rating: 5.0,
    eventsHosted: 54,
    totalAttendees: 6800,
    baseFollowers: 3910,
    avatarBg: 'from-amber-500 to-orange-600',
    initials: 'CG',
    coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000',
    featuredEventId: 'evt-cloud-devops-bootcamp',
    specialties: ['Kubernetes', 'Hands-on Labs', 'Certifications'],
  },
  {
    id: 'org-designcraft-studio',
    name: 'DesignCraft Global Community',
    tagline: 'UX Systems, Brand & Motion Design Summits',
    bio: 'Bringing together product designers, design engineers, and creative directors for portfolio critiques, talks, and interactive craft sessions.',
    category: 'Design & Creative',
    categorySlug: 'design',
    city: 'Dhaka & Kuala Lumpur',
    verified: true,
    rating: 4.9,
    eventsHosted: 24,
    totalAttendees: 11400,
    baseFollowers: 5340,
    avatarBg: 'from-cyan-500 to-sky-600',
    initials: 'DG',
    coverImage: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000',
    featuredEventId: 'evt-creative-design-conf',
    specialties: ['Design Systems', 'Motion UI', 'Portfolio Reviews'],
  },
];

const STORAGE_KEY = 'eventify_followed_organizers';

export default function OrganizersDirectoryPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [onlyFollowing, setOnlyFollowing] = useState(false);
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setFollowedIds(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleFollow = (org: OrganizerProfile) => {
    setFollowedIds((prev) => {
      const exists = prev.includes(org.id);
      const next = exists ? prev.filter((id) => id !== org.id) : [...prev, org.id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      toast({
        title: exists ? `Unfollowed ${org.name}` : `Following ${org.name}`,
        description: exists
          ? 'You will no longer receive priority alerts for this host.'
          : 'You will be notified first when new tickets drop from this host.',
      });
      return next;
    });
  };

  const categories = useMemo(
    () => Array.from(new Set(ORGANIZERS_CATALOG.map((o) => o.category))),
    []
  );

  const filteredOrganizers = useMemo(() => {
    return ORGANIZERS_CATALOG.filter((org) => {
      if (onlyFollowing && !followedIds.includes(org.id)) return false;
      if (activeCategory !== 'ALL' && org.category !== activeCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const matches =
          org.name.toLowerCase().includes(q) ||
          org.tagline.toLowerCase().includes(q) ||
          org.city.toLowerCase().includes(q) ||
          org.specialties.some((s) => s.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [search, activeCategory, onlyFollowing, followedIds]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-24">
      {/* Hero Section */}
      <section className="relative py-20 px-6 border-b border-white/5 overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-pink-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-5">
                <BadgeCheck className="w-3.5 h-3.5" /> Verified Hosts &amp; Collectives
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                Discover Top Event Organizers
              </h1>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                Follow vetted production studios, tech communities, and global curators to get early-bird access whenever new experiences launch.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/pricing">
                <Button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:shadow-lg hover:shadow-indigo-500/25 text-white rounded-xl h-11 px-5 cursor-pointer">
                  <Sparkles className="w-4 h-4 mr-2" /> Host on Eventify
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-white/10 bg-slate-900/70 hover:bg-white/10 text-slate-200 rounded-xl h-11 px-5 cursor-pointer"
                >
                  Apply for Verification
                </Button>
              </Link>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="mt-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-slate-900/50 border border-white/10 p-4 rounded-2xl">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hosts, cities, or specialties..."
                className="pl-10 bg-slate-950/70 border-white/10 text-white rounded-xl h-11"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                onClick={() => setActiveCategory('ALL')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                  activeCategory === 'ALL'
                    ? 'bg-indigo-500 text-white border-indigo-400'
                    : 'bg-slate-950/70 text-slate-400 border-white/5 hover:text-white'
                }`}
              >
                All Hosts
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                    activeCategory === cat
                      ? 'bg-indigo-500 text-white border-indigo-400'
                      : 'bg-slate-950/70 text-slate-400 border-white/5 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                onClick={() => setOnlyFollowing((v) => !v)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border flex items-center gap-1.5 ${
                  onlyFollowing
                    ? 'bg-pink-500/20 text-pink-300 border-pink-500/40'
                    : 'bg-slate-950/70 text-slate-400 border-white/5 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" /> Following ({followedIds.length})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Organizers Grid */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        {filteredOrganizers.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/30 border border-white/5 rounded-3xl">
            <Building2 className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No matching organizers found</h3>
            <p className="text-slate-400 text-sm mb-6">
              Try clearing your filters or search keyword to explore all verified hosts.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearch('');
                setActiveCategory('ALL');
                setOnlyFollowing(false);
              }}
              className="border-white/10 text-indigo-400 hover:bg-indigo-500/10 rounded-xl cursor-pointer"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOrganizers.map((org) => {
              const isFollowing = followedIds.includes(org.id);
              const displayFollowers = org.baseFollowers + (isFollowing ? 1 : 0);

              return (
                <div
                  key={org.id}
                  className="bg-slate-900/50 border border-white/5 hover:border-indigo-500/40 rounded-3xl overflow-hidden flex flex-col transition-all duration-300 shadow-xl group"
                >
                  {/* Cover image */}
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={org.coverImage}
                      alt={org.name}
                      className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-indigo-300">
                      {org.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 pt-0 flex-1 flex flex-col">
                    {/* Avatar + Follow Button */}
                    <div className="flex items-end justify-between -mt-8 mb-4 relative z-10">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${org.avatarBg} border-4 border-slate-900 flex items-center justify-center text-white font-extrabold text-xl shadow-lg`}
                      >
                        {org.initials}
                      </div>

                      <Button
                        size="sm"
                        onClick={() => toggleFollow(org)}
                        className={`rounded-xl h-9 px-3.5 text-xs font-bold cursor-pointer transition-all ${
                          isFollowing
                            ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/25'
                            : 'bg-indigo-500 hover:bg-indigo-600 text-white'
                        }`}
                      >
                        {isFollowing ? (
                          <>
                            <UserCheck className="w-3.5 h-3.5 mr-1.5" /> Following
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-3.5 h-3.5 mr-1.5" /> Follow
                          </>
                        )}
                      </Button>
                    </div>

                    <div className="flex items-center gap-1.5 mb-1">
                      <h3 className="text-lg font-bold text-white truncate">{org.name}</h3>
                      {org.verified && (
                        <BadgeCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs font-semibold text-indigo-400 mb-3">{org.tagline}</p>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">
                      {org.bio}
                    </p>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {org.specialties.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-slate-950/70 border border-white/5 text-[11px] text-slate-300 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats strip */}
                    <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-2xl bg-slate-950/60 border border-white/5 mb-5 text-center">
                      <div>
                        <p className="text-sm font-extrabold text-white">{org.eventsHosted}</p>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                          Events
                        </p>
                      </div>
                      <div className="border-x border-white/5">
                        <p className="text-sm font-extrabold text-white">
                          {displayFollowers.toLocaleString()}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                          Followers
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-amber-400 flex items-center justify-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400" /> {org.rating.toFixed(1)}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                          Rating
                        </p>
                      </div>
                    </div>

                    {/* Footer actions */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        {org.city}
                      </span>
                      <Link
                        href={`/events/${org.featuredEventId}`}
                        className="inline-flex items-center gap-1 font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        Featured Event <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Become an Organizer Banner */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-violet-950/60 border border-indigo-500/20 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3">
              <Globe className="w-4 h-4" /> For Venues &amp; Creators
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
              Launch your next sold-out event with Eventify
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Get instant QR check-in scanners, anti-scalping pass security, real-time payout analytics, and placement inside our global explorer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/pricing">
              <Button className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl h-11 px-6 font-bold cursor-pointer">
                Explore Host Pricing
              </Button>
            </Link>
            <Link href="/login?tab=register">
              <Button
                variant="outline"
                className="border-white/15 bg-slate-950/60 hover:bg-white/10 text-white rounded-xl h-11 px-6 font-bold cursor-pointer"
              >
                Create Host Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
