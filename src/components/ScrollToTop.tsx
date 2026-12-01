'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      title="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white border border-indigo-400/40 shadow-lg shadow-indigo-500/30 backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
