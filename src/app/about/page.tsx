'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Rocket, ShieldCheck, Zap, Globe, Users, Award, Heart, 
  Sparkles, CheckCircle2, ArrowRight, Calendar, MapPin, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutUsPage() {
  const router = useRouter();

  const stats = [
    { label: 'Verified Global Events', value: '1,200+' },
    { label: 'Passes Issued Securely', value: '45,000+' },
    { label: 'Gate Scan Verification', value: '0.3 sec' },
    { label: 'Attendee Rating', value: '4.9 / 5' },
  ];

  const values = [
    {
      icon: Zap,
      title: 'Frictionless Ticketing',
      desc: 'No long queues or paper tickets. Our cryptographically secured QR engine verifies gate passes in under a third of a second.',
    },
    {
      icon: ShieldCheck,
      title: 'Anti-Scalping Guarantee',
      desc: 'Every ticket is tied to authentic attendee identities with anti-counterfeit protection. Zero duplicated or fake passes.',
    },
    {
      icon: Globe,
      title: 'Global Community',
      desc: 'From tech keynotes in Dhaka and Singapore to music arenas in London, we connect audiences to experiences that matter.',
    },
    {
      icon: Heart,
      title: 'Attendee-Centric Care',
      desc: 'Transparent pricing with zero hidden fees. Automated refunds whenever events are cancelled or rescheduled by hosts.',
    },
  ];

  const team = [
    {
      name: 'Ahanaf Mubasshir',
      role: 'Founder & Lead Architect',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
      bio: 'Pioneering next-generation event infrastructure and high-throughput ticket security.',
    },
    {
      name: 'Elena Rostova',
      role: 'Head of Event Operations',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600',
      bio: 'Overseeing global partnerships with concert arenas, tech conferences, and venues.',
    },
    {
      name: 'Marcus Vance',
      role: 'VP of Platform Engineering',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
      bio: 'Leading real-time ticket scanning pipelines, cloud infrastructure, and QR algorithms.',
    },
    {
      name: 'Aisha Chowdhury',
      role: 'Head of Attendee Experience',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600',
      bio: 'Championing buyer protection, customer happiness, and seamless gate admission.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-28 px-6 text-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Building The Future Of Live Experiences
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Connecting People Through <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Unforgettable Live Moments
            </span>
          </h1>

          <p className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Eventify was founded on a simple principle: discovering, booking, and entering live events should be effortless, secure, and instant.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button 
              onClick={() => router.push('/events')}
              className="bg-indigo-500 hover:bg-indigo-600 px-6 py-6 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 cursor-pointer"
            >
              Explore Live Events <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline"
              onClick={() => router.push('/contact')}
              className="border-white/10 hover:bg-white/5 px-6 py-6 rounded-xl text-slate-300 cursor-pointer"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="py-16 bg-slate-900/30 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-2">{s.value}</h3>
                <p className="text-slate-400 text-xs md:text-sm font-semibold uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2 block">
              Our Journey & Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-6 leading-snug">
              Eliminating scalpers, lines, and lost tickets once and for all.
            </h2>
            <div className="space-y-4 text-slate-400 text-sm md:text-base leading-relaxed">
              <p>
                In 2026, the global live events industry was still plagued by paper printouts, duplicate barcode scalping, and chaotic gate security queues. We engineered Eventify to bring consumer-grade simplicity and institutional-grade cryptographic security to event management.
              </p>
              <p>
                Whether you're organizing a 10,000-seat stadium championship, an invite-only AI summit, or a boutique masterclass, Eventify gives you real-time revenue analytics, optical gate scanning, and automated attendee communication out of the box.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-sm font-semibold text-slate-200">Bank-Grade 256-Bit SSL</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-sm font-semibold text-slate-200">Dynamic Anti-Clone QR</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-sm font-semibold text-slate-200">1-Click Calendar Sync</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-sm font-semibold text-slate-200">24/7 Organizer Support</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900 relative">
              <img 
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000" 
                alt="Eventify Live Crowd" 
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10">
                <p className="text-sm font-bold text-white mb-1">Empowering 500+ Host Organizers</p>
                <p className="text-xs text-slate-400">From indie music promoters to multinational technology conferences.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-24 px-6 bg-slate-900/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 block">
              Built on Trust
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Our Core Principles</h2>
            <p className="text-slate-400 text-sm">How we design every tool, pass, and workflow across Eventify.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <Card key={v.title} className="bg-slate-900/40 border-white/5 p-6 hover:border-indigo-500/30 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2 block">
              People Behind Eventify
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Meet Our Leadership</h2>
            <p className="text-slate-400 text-sm">Passionate technologists, event producers, and community builders.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((m) => (
              <div key={m.name} className="group p-5 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-indigo-500/30 transition-all flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden mb-5 border-2 border-indigo-500/30 group-hover:scale-105 transition-transform">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-lg font-bold text-white mb-1">{m.name}</h4>
                <p className="text-xs font-semibold text-indigo-400 mb-3">{m.role}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
