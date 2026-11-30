'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Eye, FileText, Bell, Database, Globe } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const lastUpdated = 'November 30, 2026';

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="border-b border-white/5 pb-10 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> Privacy & Data Protection
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: <span className="text-slate-300 font-semibold">{lastUpdated}</span> | Effective Immediately
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-12 text-slate-300 text-sm md:text-base leading-relaxed">
          
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-indigo-400" /> 1. Overview & Commitment
            </h2>
            <p className="text-slate-400 mb-4">
              At Eventify ("we", "our", or "us"), we respect your privacy and are committed to protecting the personal data you share with us. This Privacy Policy details how we collect, process, store, and safeguard your personal information when you browse our event marketplace, purchase gate passes, or organize experiences on our platform.
            </p>
            <p className="text-slate-400">
              We never sell your personal data to third-party data brokers or advertisers. Our data collection is strictly bounded to delivering reliable event ticketing and identity verification at admission gates.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" /> 2. Information We Collect
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>
                <strong className="text-white">Account Information:</strong> When you register on Eventify, we collect your full name, email address, password hash, and role type.
              </li>
              <li>
                <strong className="text-white">Ticketing & Booking Data:</strong> When purchasing event passes, we record your chosen seat count, booking code, special requirements (e.g. accessibility accommodations), and pass status.
              </li>
              <li>
                <strong className="text-white">Payment Transactions:</strong> Payments are processed via encrypted payment gateways (bKash, Nagad, Visa, Mastercard). We never store raw card numbers on our servers; only tokenized transaction IDs and payment status (PAID/UNPAID) are stored.
              </li>
              <li>
                <strong className="text-white">Device & Access Logs:</strong> We collect IP addresses, browser agent headers, and access timestamps for fraud monitoring, rate limiting, and account security audit trails.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-indigo-400" /> 3. How We Use Your Information
            </h2>
            <p className="text-slate-400 mb-3">Your data is utilized strictly for lawful purposes:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>Generating cryptographically unique QR gate passes and dispatching booking receipts.</li>
              <li>Enabling venue organizers and gate security to verify ticket authenticity in 0.3 seconds.</li>
              <li>Sending crucial operational alerts (e.g., schedule modifications, venue changes, cancellations).</li>
              <li>Preventing unauthorized ticket scalping, bot abuse, and duplicate admissions.</li>
              <li>Complying with statutory accounting and tax filing obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-400" /> 4. Data Sharing & Third Parties
            </h2>
            <p className="text-slate-400 mb-4">
              We share relevant attendee information strictly with the authorized organizer of the specific event you booked (e.g., attendee names on gate rosters). We ensure all event hosts are legally bound by confidentiality and GDPR-compliant processing terms.
            </p>
            <p className="text-slate-400">
              We may disclose personal data if required by law enforcement subpoenas or valid court orders to investigate fraudulent transactions.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" /> 5. Your Legal Rights & Data Control
            </h2>
            <p className="text-slate-400 mb-3">Under international data regulations (including GDPR & CCPA), you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>Request an export copy of all your personal data held by Eventify.</li>
              <li>Request correction or rectification of any inaccurate personal profile details.</li>
              <li>Request permanent deletion of your account and personal history (subject to active event pass obligations).</li>
              <li>Opt out of marketing newsletters and non-critical product updates at any time.</li>
            </ul>
          </section>

          <section className="p-6 rounded-2xl bg-slate-900/60 border border-white/5">
            <h3 className="text-lg font-bold text-white mb-2">Questions or Data Protection Inquiries?</h3>
            <p className="text-slate-400 text-sm mb-4">
              If you have any questions or wish to exercise your data subject rights, contact our Data Protection Officer:
            </p>
            <p className="text-indigo-400 font-semibold text-sm">privacy@eventify.app</p>
            <p className="text-slate-500 text-xs mt-1">Level 12, Gulshan Avenue, Dhaka 1212, Bangladesh</p>
          </section>

        </div>

      </div>
    </div>
  );
}
