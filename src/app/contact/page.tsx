'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/ui/toast';
import { 
  Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, 
  ShieldCheck, HelpCircle, CheckCircle2, Sparkles, Building2 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ContactPage() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('TICKET_SUPPORT');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: 'Missing Details',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitted(true);
    toast({
      title: 'Inquiry Sent Successfully!',
      description: `Thank you ${name}. Our support team will reply to ${email} within 2 business hours.`,
    });
  };

  const offices = [
    {
      city: 'Dhaka (HQ)',
      country: 'Bangladesh',
      address: 'Level 12, Gulshan Avenue, Dhaka 1212',
      phone: '+880 1700-000000',
      email: 'dhaka@eventify.app',
    },
    {
      city: 'Singapore',
      country: 'Asia-Pacific Hub',
      address: '71 Robinson Road, #14-01, Singapore 068895',
      phone: '+65 6700-1122',
      email: 'apac@eventify.app',
    },
    {
      city: 'London',
      country: 'United Kingdom',
      address: '25 Bank Street, Canary Wharf, London E14 5JP',
      phone: '+44 20 7946 0912',
      email: 'uk@eventify.app',
    },
    {
      city: 'San Francisco',
      country: 'United States',
      address: '500 Howard Street, Suite 400, San Francisco, CA 94105',
      phone: '+1 (415) 555-0199',
      email: 'us@eventify.app',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <section className="relative py-24 px-6 text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> We Are Always Ready To Help
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
            Get in Touch with Eventify
          </h1>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about booking tickets, hosting your next big festival, or API integrations? Our dedicated team is here 24/7.
          </p>
        </div>
      </section>

      {/* Main Grid: Form & Channels */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
          
          {/* Inquiry Form */}
          <Card className="bg-slate-900/40 border-white/5 p-8 md:p-10 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-2">Send us a Message</h2>
            <p className="text-xs text-slate-400 mb-8">Fill out the form below and we will get back to you promptly.</p>

            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Dispatched!</h3>
                <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">
                  Our customer support specialists have received your ticket and will respond to <strong>{email}</strong> shortly.
                </p>
                <Button 
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  variant="outline"
                  className="border-white/10 text-white rounded-xl text-xs cursor-pointer"
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Name</label>
                    <Input 
                      placeholder="e.g. Sarah Jenkins"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-slate-950 border-white/10 text-white rounded-xl py-5"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                    <Input 
                      type="email"
                      placeholder="e.g. sarah@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-slate-950 border-white/10 text-white rounded-xl py-5"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Inquiry Topic</label>
                  <Select value={category} onValueChange={(val) => setCategory(val ?? 'TICKET_SUPPORT')}>
                    <SelectTrigger className="bg-slate-950 border-white/10 text-white rounded-xl h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-white/10 text-slate-300">
                      <SelectItem value="TICKET_SUPPORT">Ticket & Gate Pass Support</SelectItem>
                      <SelectItem value="ORGANIZER_PARTNERSHIP">Hosting Events & Organizer Partnership</SelectItem>
                      <SelectItem value="PAYMENT_REFUND">Billing, Payments & Refunds</SelectItem>
                      <SelectItem value="ENTERPRISE_API">Enterprise API & White-label Solutions</SelectItem>
                      <SelectItem value="PRESS_MEDIA">Press, Media & Brand Inquiries</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Message</label>
                  <textarea 
                    rows={5}
                    placeholder="Provide details about your query or event..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 text-white rounded-xl p-4 text-sm focus:outline-none focus:border-indigo-500 resize-none"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="bg-indigo-500 hover:bg-indigo-600 font-bold py-6 rounded-xl shadow-lg shadow-indigo-500/25 cursor-pointer mt-2"
                >
                  Send Inquiry <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}
          </Card>

          {/* Quick Contact Info Sidebar */}
          <div className="flex flex-col gap-6">
            <Card className="bg-slate-900/40 border-white/5 p-6 rounded-2xl flex flex-col gap-5">
              <h3 className="font-bold text-white text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" /> Direct Support
              </h3>
              
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <Mail className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Us</p>
                  <p className="text-sm font-semibold text-white">support@eventify.app</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Average reply time: 15 mins</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Telephone Helpline</p>
                  <p className="text-sm font-semibold text-white">+880 (961) 000-0000</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Mon - Sat: 9:00 AM - 10:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <Clock className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Event Hours</p>
                  <p className="text-sm font-semibold text-white">24/7 Gate Verification</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Automated QR check-ins never sleep</p>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-950/50 to-slate-900 border-white/10 p-6 rounded-2xl">
              <h4 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-400" /> Need Quick Answers?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Check out our curated answers regarding refunds, digital boarding passes, ticket transfers, and organizer guidelines.
              </p>
              <Link href="/#faq" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                Browse Frequently Asked Questions &rarr;
              </Link>
            </Card>
          </div>

        </div>
      </section>

      {/* Worldwide Offices */}
      <section className="py-20 px-6 bg-slate-900/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 block flex items-center justify-center gap-1.5">
              <Building2 className="w-4 h-4" /> Global Presence
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Our Worldwide Offices</h2>
            <p className="text-slate-400 text-sm">Providing on-the-ground support to venues and organizers globally.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((off) => (
              <Card key={off.city} className="bg-slate-900/40 border-white/5 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400 block mb-1">{off.country}</span>
                  <h4 className="text-lg font-bold text-white mb-3">{off.city}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{off.address}</p>
                </div>
                <div className="pt-4 border-t border-white/5 text-xs text-slate-400 flex flex-col gap-1">
                  <p className="text-slate-300 font-semibold">{off.phone}</p>
                  <p className="text-indigo-400">{off.email}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
