'use client';

import React from 'react';
import Link from 'next/link';
import { FileCheck, AlertCircle, RefreshCw, ShieldAlert, Award, Scale } from 'lucide-react';

export default function TermsAndConditionsPage() {
  const lastUpdated = 'November 30, 2026';

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="border-b border-white/5 pb-10 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <FileCheck className="w-3.5 h-3.5" /> Legal Terms of Service
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            Terms and Conditions
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: <span className="text-slate-300 font-semibold">{lastUpdated}</span> | Version 2.4
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-12 text-slate-300 text-sm md:text-base leading-relaxed">
          
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-indigo-400" /> 1. Agreement to Terms
            </h2>
            <p className="text-slate-400 mb-4">
              These Terms and Conditions constitute a legally binding agreement between you ("Attendee", "Organizer", or "User") and Eventify Ltd. By accessing our platform, creating an account, or reserving event admission passes, you agree to comply with and be bound by all clauses described herein.
            </p>
            <p className="text-slate-400">
              If you do not agree with any part of these terms, you must discontinue your use of Eventify immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-indigo-400" /> 2. Ticketing & Gate Admission Rules
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>
                <strong className="text-white">Dynamic Boarding Pass:</strong> Each confirmed ticket generates a unique, cryptographically signed booking code and QR pass. Presenting this pass on a mobile screen or physical PDF print is required for gate admission.
              </li>
              <li>
                <strong className="text-white">Single-Use Admission:</strong> Once a QR ticket is scanned and marked as <em>CHECKED IN / ATTENDED</em> by authorized venue staff, the pass is permanently invalidated for subsequent entries.
              </li>
              <li>
                <strong className="text-white">Accuracy of Booking:</strong> Attendees are responsible for ensuring that the number of seats and event details selected during checkout match their intended booking before finalizing payment.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-indigo-400" /> 3. Cancellations, Refunds & Rescheduling
            </h2>
            <p className="text-slate-400 mb-3">Our Buyer Protection Policy protects all attendees:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>
                <strong className="text-white">Event Cancellation by Organizer:</strong> If an event is cancelled by the host or organizer, attendees are entitled to a 100% full refund automatically credited back to their original payment method within 3 to 5 business days.
              </li>
              <li>
                <strong className="text-white">Date / Venue Rescheduling:</strong> If an event date is altered significantly and an attendee cannot attend the rescheduled date, a full refund request may be submitted up to 48 hours prior to the new date.
              </li>
              <li>
                <strong className="text-white">Attendee Self-Cancellation:</strong> If enabled by the event organizer, attendees may cancel pending bookings directly from their dashboard before the event cutoff window.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-indigo-400" /> 4. Anti-Scalping & Prohibited Conduct
            </h2>
            <p className="text-slate-400 mb-3">To preserve fair access for genuine fans and attendees, the following activities are strictly prohibited:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>Reselling passes at prices higher than face value (scalping) via unauthorized secondary websites.</li>
              <li>Deploying automated scripts, bots, or scrapers to bulk-reserve passes within milliseconds of ticket drops.</li>
              <li>Forging, altering, or duplicating digital QR boarding passes.</li>
              <li>Disruptive behavior or non-compliance with venue safety regulations at event entrance gates.</li>
            </ul>
            <p className="text-slate-400 mt-3">
              Violations will result in immediate pass revocation without refund and permanent account suspension.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" /> 5. Organizer Obligations
            </h2>
            <p className="text-slate-400 mb-3">Hosts and event organizers publishing events on Eventify agree to:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>Provide accurate venue addresses, date, start times, and ticket tier descriptions.</li>
              <li>Honor all validly issued Eventify QR passes presented at the venue gate.</li>
              <li>Notify attendees promptly via platform notification broadcasts regarding any schedule changes.</li>
              <li>Hold all required municipal permits, music licenses, and fire safety certifications for the venue.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-indigo-400" /> 6. Limitation of Liability
            </h2>
            <p className="text-slate-400">
              Eventify serves as the secure ticketing marketplace and verification engine. We are not liable for personal property lost at venues, artist line-up substitutions made by organizers, or performance quality. In all cases, Eventify's maximum liability is strictly limited to the purchase price of the ticket pass.
            </p>
          </section>

          <section className="p-6 rounded-2xl bg-slate-900/60 border border-white/5">
            <h3 className="text-lg font-bold text-white mb-2">Need Legal or Compliance Clarification?</h3>
            <p className="text-slate-400 text-sm mb-4">
              For any legal notices, partnership contracts, or compliance inquiries, reach out to our legal department:
            </p>
            <p className="text-indigo-400 font-semibold text-sm">legal@eventify.app</p>
            <p className="text-slate-500 text-xs mt-1">Eventify Ltd. Registered in Dhaka, Bangladesh & Singapore</p>
          </section>

        </div>

      </div>
    </div>
  );
}
