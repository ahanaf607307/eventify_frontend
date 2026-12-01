'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Sparkles,
  Calculator,
  ShieldCheck,
  Zap,
  Building2,
  ArrowRight,
  ChevronDown,
  Ticket,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type BillingCycle = 'monthly' | 'annual';
type CalcPlanKey = 'community' | 'pro' | 'enterprise';

const PLANS = [
  {
    key: 'community' as CalcPlanKey,
    name: 'Community Host',
    badge: 'Starter',
    description: 'Ideal for meetups, college fests, workshops, and independent creators.',
    monthlyPrice: 0,
    annualPrice: 0,
    ticketFeePercent: 4.5,
    ticketFeeFixed: 25,
    highlighted: false,
    ctaLabel: 'Start Hosting Free',
    ctaHref: '/login?tab=register',
    features: [
      'Zero fees on free RSVP events',
      'Dynamic anti-fraud QR passes',
      'Instant public listing on Explore & Calendar',
      'Attendee email confirmations & reminders',
      'Mobile check-in scanner app access',
      'Standard 3-business-day bank payouts',
    ],
  },
  {
    key: 'pro' as CalcPlanKey,
    name: 'Pro Organizer',
    badge: 'Most Popular',
    description: 'Built for growing conferences, music festivals, and recurring event series.',
    monthlyPrice: 3900,
    annualPrice: 3120,
    ticketFeePercent: 2.5,
    ticketFeeFixed: 15,
    highlighted: true,
    ctaLabel: 'Launch with Pro',
    ctaHref: '/login?tab=register',
    features: [
      'Reduced 2.5% + BDT 15 ticketing fee',
      'Multi-tier passes (Early Bird, VIP, Group)',
      'Custom promo codes & affiliate tracking',
      'Featured homepage & newsletter placement',
      'Full attendee CRM & CSV export',
      'Priority 24-hour express payouts',
      'Verified Organizer badge on directory',
    ],
  },
  {
    key: 'enterprise' as CalcPlanKey,
    name: 'Enterprise Venue',
    badge: 'High Volume',
    description: 'Tailored infrastructure for stadiums, expos, and national promoters.',
    monthlyPrice: 14900,
    annualPrice: 11920,
    ticketFeePercent: 1.5,
    ticketFeeFixed: 10,
    highlighted: false,
    ctaLabel: 'Contact Sales Team',
    ctaHref: '/contact',
    features: [
      'Lowest 1.5% + BDT 10 ticketing fee',
      'Unlimited team roles & gate scanners',
      'Custom white-label domain & checkout',
      'Dedicated on-site entry ops engineer',
      'Real-time REST webhooks & ERP sync',
      'Same-day rolling settlement options',
      '99.99% uptime SLA & 24/7 hotline',
    ],
  },
];

const PRICING_FAQS = [
  {
    q: 'Are there any charges when hosting a free community event?',
    a: 'None at all. Free events carry zero platform fees, zero per-ticket charges, and full access to QR check-in and public calendar discovery.',
  },
  {
    q: 'Can I pass the ticketing service fee onto the buyer?',
    a: 'Yes! During event creation you can choose to pass the platform fee directly to attendees at checkout so you keep 100% of your listed ticket face value, or absorb it into an all-inclusive ticket price.',
  },
  {
    q: 'How quickly do organizers receive ticket sales payouts?',
    a: 'Community hosts receive settlements within 3 business days after the event concludes. Pro and Enterprise partners qualify for rolling pre-event payouts and 24-hour settlements.',
  },
  {
    q: 'Can I switch plans or cancel my subscription anytime?',
    a: 'Yes. Subscriptions can be switched or cancelled directly from your organizer dashboard with no lock-in penalties.',
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [ticketPrice, setTicketPrice] = useState<number>(1500);
  const [ticketCount, setTicketCount] = useState<number>(350);
  const [calcPlan, setCalcPlan] = useState<CalcPlanKey>('pro');
  const [passFeeToBuyer, setPassFeeToBuyer] = useState<boolean>(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calculation = useMemo(() => {
    const plan = PLANS.find((p) => p.key === calcPlan) || PLANS[1];
    const grossSales = ticketPrice * ticketCount;
    const feePerTicket = Math.round((ticketPrice * plan.ticketFeePercent) / 100 + plan.ticketFeeFixed);
    const totalPlatformFee = feePerTicket * ticketCount;
    const buyerPaysPerTicket = passFeeToBuyer ? ticketPrice + feePerTicket : ticketPrice;
    const netPayout = passFeeToBuyer ? grossSales : Math.max(0, grossSales - totalPlatformFee);

    return {
      plan,
      grossSales,
      feePerTicket,
      totalPlatformFee,
      buyerPaysPerTicket,
      netPayout,
    };
  }, [ticketPrice, ticketCount, calcPlan, passFeeToBuyer]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-24">
      {/* Hero */}
      <section className="relative py-20 px-6 border-b border-white/5 overflow-hidden text-center">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-72 bg-indigo-600/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Transparent Organizer Pricing
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-5">
            Simple pricing built to{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              scale your events
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Free forever for free events. Competitive, predictable fees for paid ticketing with zero hidden gateway markups.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-white/10">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-indigo-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBilling('annual')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                billing === 'annual'
                  ? 'bg-indigo-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual Billing
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PLANS.map((plan) => {
            const activePrice = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.key}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-indigo-950/60 via-slate-900 to-slate-900 border-2 border-indigo-500/70 shadow-2xl shadow-indigo-500/15'
                    : 'bg-slate-900/50 border border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                        plan.highlighted
                          ? 'bg-indigo-500 text-white'
                          : 'bg-white/5 text-slate-300 border border-white/10'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">{plan.description}</p>

                  <div className="mb-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold text-white">
                        {activePrice === 0 ? 'Free' : `BDT ${activePrice.toLocaleString()}`}
                      </span>
                      {activePrice > 0 && (
                        <span className="text-sm text-slate-400 font-medium">/ month</span>
                      )}
                    </div>
                    <p className="text-xs text-indigo-300 font-semibold mt-2 flex items-center gap-1.5">
                      <Ticket className="w-3.5 h-3.5" />
                      {plan.ticketFeePercent}% + BDT {plan.ticketFeeFixed} per paid ticket
                    </p>
                  </div>

                  <ul className="flex flex-col gap-3.5 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={plan.ctaHref} className="block">
                  <Button
                    className={`w-full h-12 rounded-xl font-bold cursor-pointer ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-indigo-500 to-violet-600 hover:shadow-lg hover:shadow-indigo-500/30 text-white'
                        : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    {plan.ctaLabel} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Revenue & Payout Calculator */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">
                <Calculator className="w-4 h-4" /> Interactive Estimator
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                Ticket Revenue &amp; Payout Calculator
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Simulate your ticket sales and compare exact organizer take-home revenue across plans.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/70 p-1 rounded-xl border border-white/10">
              {PLANS.map((p) => (
                <button
                  key={p.key}
                  onClick={() => setCalcPlan(p.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    calcPlan === p.key
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {p.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Controls */}
            <div className="lg:col-span-7 flex flex-col gap-7">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-slate-300">
                    Average Ticket Price
                  </label>
                  <span className="text-lg font-extrabold text-indigo-400">
                    BDT {ticketPrice.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={15000}
                  step={100}
                  value={ticketPrice}
                  onChange={(e) => setTicketPrice(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
                  <span>BDT 200</span>
                  <span>BDT 7,500</span>
                  <span>BDT 15,000</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-slate-300">
                    Expected Tickets Sold
                  </label>
                  <span className="text-lg font-extrabold text-indigo-400">
                    {ticketCount.toLocaleString()} attendees
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={5000}
                  step={10}
                  value={ticketCount}
                  onChange={(e) => setTicketCount(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
                  <span>20 seats</span>
                  <span>2,500 seats</span>
                  <span>5,000 seats</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950/70 border border-white/5">
                <div>
                  <p className="text-sm font-bold text-white">Fee Handling Preference</p>
                  <p className="text-xs text-slate-400">
                    Decide whether attendees cover the service fee at checkout.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setPassFeeToBuyer(true)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                      passFeeToBuyer
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-900 text-slate-400 border-white/10'
                    }`}
                  >
                    Pass to Buyer
                  </button>
                  <button
                    onClick={() => setPassFeeToBuyer(false)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                      !passFeeToBuyer
                        ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                        : 'bg-slate-900 text-slate-400 border-white/10'
                    }`}
                  >
                    Absorb Fee
                  </button>
                </div>
              </div>
            </div>

            {/* Output Summary */}
            <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950/70 via-slate-950 to-slate-950 border border-indigo-500/30 rounded-3xl p-7">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> Estimated Net Payout
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300">
                  {calculation.plan.name}
                </span>
              </div>

              <p className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
                BDT {calculation.netPayout.toLocaleString()}
              </p>

              <div className="flex flex-col gap-3 text-sm pt-5 border-t border-white/10">
                <div className="flex justify-between text-slate-400">
                  <span>Gross Ticket Sales</span>
                  <span className="text-white font-semibold">
                    BDT {calculation.grossSales.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Attendee Checkout Price</span>
                  <span className="text-white font-semibold">
                    BDT {calculation.buyerPaysPerTicket.toLocaleString()} / ticket
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>
                    Service Fee ({calculation.plan.ticketFeePercent}% + BDT {calculation.plan.ticketFeeFixed})
                  </span>
                  <span className={passFeeToBuyer ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                    {passFeeToBuyer
                      ? 'Covered by Buyer'
                      : `- BDT ${calculation.totalPlatformFee.toLocaleString()}`}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Includes anti-scalping QR verification and automated digital receipts.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Trust Highlights */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5">
            <Zap className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Instant Gate Throughput</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Scan over 1,200 QR passes per minute across multiple offline-ready devices with real-time duplicate prevention.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">PCI-DSS Tokenized Checkout</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Support local mobile wallets, cards, and corporate invoicing with automated VAT &amp; invoice generation.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5">
            <Building2 className="w-8 h-8 text-violet-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Dedicated Success Team</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              From venue seating charts to high-concurrency concert drops, our engineers monitor your launch in real time.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-6 pt-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            Frequently Asked Pricing Questions
          </h2>
          <p className="text-slate-400 text-sm">
            Everything organizers need to know about fees, settlements, and plan flexibility.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {PRICING_FAQS.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-slate-900/50 border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-bold text-white text-sm md:text-base">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
