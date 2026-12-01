'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/ui/toast';
import {
  HelpCircle,
  Search,
  Ticket,
  RefreshCcw,
  ShieldCheck,
  Calendar,
  ChevronDown,
  ThumbsUp,
  ThumbsDown,
  Mail,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface HelpArticle {
  id: string;
  category: 'Ticketing & QR' | 'Refunds & Transfers' | 'Hosting Events' | 'Account & Security';
  question: string;
  answer: string;
  tags: string[];
}

const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'qr-pass-delivery',
    category: 'Ticketing & QR',
    question: 'Where do I find my QR boarding pass after booking?',
    answer:
      'Immediately after checkout confirmation, your encrypted QR pass is available in your Attendee Dashboard under "My Bookings" and also sent to your registered email. You can open it online or save a PDF/screenshot for offline gate entry.',
    tags: ['qr', 'ticket', 'pass', 'download'],
  },
  {
    id: 'promo-codes-use',
    category: 'Ticketing & QR',
    question: 'How do I apply a promo code or group discount?',
    answer:
      'Open any event detail page, click "Book Pass", select your preferred pass tier (Standard, VIP Priority, or Group Bundle), and enter a valid code such as WELCOME10 or EARLYBIRD20 in the Promo Code box before confirming.',
    tags: ['promo', 'discount', 'coupon', 'vip'],
  },
  {
    id: 'multiple-seats-entry',
    category: 'Ticketing & QR',
    question: 'Can I book multiple seats under one account for friends?',
    answer:
      'Yes! You can reserve multiple seats in a single booking. All seats are bundled under your master booking pass and gate staff can check in your entire group together or individually.',
    tags: ['group', 'friends', 'seats', 'multiple'],
  },
  {
    id: 'refund-guarantee',
    category: 'Refunds & Transfers',
    question: 'What happens if an event is cancelled or rescheduled?',
    answer:
      'Every paid ticket is covered by our 100% Eventify Buyer Guarantee. If an organizer cancels an event, refunds are automatically initiated back to your original payment method within 5–7 business days. For rescheduled dates, you may keep your existing pass or request a full refund.',
    tags: ['refund', 'cancel', 'guarantee', 'reschedule'],
  },
  {
    id: 'ticket-transfer',
    category: 'Refunds & Transfers',
    question: 'Can I transfer my ticket to another person if I cannot attend?',
    answer:
      'Most events support one-click attendee name changes up to 24 hours before doors open. Visit your Dashboard, open the active pass, or contact our 24/7 support desk with your booking ID and recipient email.',
    tags: ['transfer', 'rename', 'friend', 'policy'],
  },
  {
    id: 'host-verification',
    category: 'Hosting Events',
    question: 'How do I become a Verified Organizer on Eventify?',
    answer:
      'Create an account, publish your first event, and submit your organization profile via our Contact or Organizers page. Verified partners receive a blue check badge, priority calendar placement, and faster payout cycles.',
    tags: ['organizer', 'host', 'verified', 'badge'],
  },
  {
    id: 'host-payouts',
    category: 'Hosting Events',
    question: 'When and how are organizer ticket revenues paid out?',
    answer:
      'Payouts are settled via direct bank transfer or registered merchant wallet. Community Hosts receive funds within 3 business days post-event, while Pro Organizer and Enterprise partners receive 24-hour express or rolling payouts.',
    tags: ['payout', 'settlement', 'bank', 'fees'],
  },
  {
    id: 'account-security',
    category: 'Account & Security',
    question: 'How does Eventify protect against duplicate or scalped tickets?',
    answer:
      'Each pass uses a cryptographically signed QR identifier that validates instantaneously against our gate database. Once scanned at entry, duplicate copies are automatically flagged and rejected in milliseconds.',
    tags: ['security', 'anti-scalping', 'fraud', 'privacy'],
  },
  {
    id: 'password-reset',
    category: 'Account & Security',
    question: 'I forgot my password — how do I recover my account?',
    answer:
      'Click "Sign In" and choose "Forgot Password" to receive a time-limited verification code at your email address. If you no longer have access to your email, reach out to our security team with your recent booking reference.',
    tags: ['password', 'login', 'reset', 'recovery'],
  },
];

const CATEGORIES = [
  { id: 'ALL', label: 'All Topics', icon: Sparkles },
  { id: 'Ticketing & QR', label: 'Ticketing & QR', icon: Ticket },
  { id: 'Refunds & Transfers', label: 'Refunds & Transfers', icon: RefreshCcw },
  { id: 'Hosting Events', label: 'Hosting Events', icon: Calendar },
  { id: 'Account & Security', label: 'Account & Security', icon: ShieldCheck },
] as const;

export default function HelpCenterPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [openId, setOpenId] = useState<string | null>(HELP_ARTICLES[0].id);
  const [votes, setVotes] = useState<Record<string, 'up' | 'down'>>({});

  const filteredArticles = useMemo(() => {
    return HELP_ARTICLES.filter((art) => {
      if (activeCategory !== 'ALL' && art.category !== activeCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          art.question.toLowerCase().includes(q) ||
          art.answer.toLowerCase().includes(q) ||
          art.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [search, activeCategory]);

  const castVote = (id: string, vote: 'up' | 'down') => {
    setVotes((prev) => ({ ...prev, [id]: vote }));
    toast({
      title: vote === 'up' ? 'Glad that helped!' : 'Thanks for the feedback',
      description:
        vote === 'up'
          ? 'Your rating helps us highlight the most useful guides.'
          : 'Need direct assistance? Reach our 24/7 support desk below.',
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-24">
      {/* Hero */}
      <section className="relative py-20 px-6 border-b border-white/5 overflow-hidden text-center">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-72 bg-indigo-600/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
            <HelpCircle className="w-3.5 h-3.5" /> Knowledge Base &amp; Guides
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            How can we help you today?
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8">
            Find instant answers about QR boarding passes, refunds, promo codes, and organizer payouts.
          </p>

          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search e.g. refund, QR pass, promo code, payout..."
              className="pl-12 h-14 bg-slate-900/90 border-white/15 text-white rounded-2xl text-base shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-6 pt-12">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  active
                    ? 'bg-indigo-500 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-900/60 text-slate-400 border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Articles List */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 border border-white/5 rounded-3xl">
            <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">No matching guides found</h3>
            <p className="text-sm text-slate-400 mb-6">
              Try a broader keyword or reach out directly to our support specialists.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setSearch('');
                  setActiveCategory('ALL');
                }}
                className="border-white/10 text-indigo-400 hover:bg-indigo-500/10 rounded-xl cursor-pointer"
              >
                Clear Search
              </Button>
              <Link href="/contact">
                <Button className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl cursor-pointer">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {filteredArticles.map((art) => {
              const isOpen = openId === art.id;
              const userVote = votes[art.id];

              return (
                <div
                  key={art.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-slate-900/80 border-indigo-500/40 shadow-xl'
                      : 'bg-slate-900/40 border-white/5 hover:border-white/15'
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : art.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
                        {art.category}
                      </span>
                      <h3 className="text-base md:text-lg font-bold text-white">{art.question}</h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-3 border-t border-white/5">
                      <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-5">
                        {art.answer}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                        <div className="flex flex-wrap gap-1.5">
                          {art.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-white/5 text-[11px] text-slate-400"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span>Was this helpful?</span>
                          <button
                            onClick={() => castVote(art.id, 'up')}
                            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                              userVote === 'up'
                                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                                : 'bg-slate-950 border-white/10 hover:text-white'
                            }`}
                            aria-label="Helpful"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => castVote(art.id, 'down')}
                            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                              userVote === 'down'
                                ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                                : 'bg-slate-950 border-white/10 hover:text-white'
                            }`}
                            aria-label="Not helpful"
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still Need Help Card */}
        <div className="mt-14 p-8 md:p-10 rounded-3xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Still need a hand?</h3>
              <p className="text-sm text-slate-400 max-w-lg">
                Our ticketing and gate-verification specialists respond within 15 minutes during live event hours.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/contact">
              <Button className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl h-11 px-5 font-bold cursor-pointer">
                <Mail className="w-4 h-4 mr-2" /> Contact Support <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
