'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useMyNotifications } from '@/hooks/useNotifications';
import SavedEventsDrawer from '@/components/SavedEventsDrawer';
import CommandPalette from '@/components/CommandPalette';
import { 
  Rocket, Bell, Menu, LayoutDashboard, UserCog, LogOut, ChevronDown, Calendar, Tag, ShieldAlert, Heart, Search
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoggedIn, logout } = useAuth();
  const { favoriteCount } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Notifications query (only for logged-in user)
  const { data: notifications } = useMyNotifications(isLoggedIn);
  const unreadCount = notifications ? notifications.filter(n => !n.isRead).length : 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Don't render general header on dashboard or ticket views to preserve workspace layout
  const isDashboard = pathname.startsWith('/dashboard');
  const isTicket = pathname.startsWith('/ticket');
  if (isDashboard || isTicket) return null;

  const isHome = pathname === '/';
  const isEvents = pathname.startsWith('/events');

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 font-bold text-2xl tracking-tight text-white">
          <Rocket className="w-7 h-7 text-indigo-500 fill-indigo-500/20" />
          <span>Eventify</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          <Link 
            href="/" 
            className={`font-medium transition-colors hover:text-white ${isHome ? 'text-white' : 'text-slate-400'}`}
          >
            Home
          </Link>
          <Link 
            href="/events" 
            className={`font-medium transition-colors hover:text-white ${isEvents ? 'text-white' : 'text-slate-400'}`}
          >
            Explore Events
          </Link>
          <Link 
            href="/calendar" 
            className={`font-medium transition-colors hover:text-white ${pathname === '/calendar' ? 'text-white' : 'text-slate-400'}`}
          >
            Calendar
          </Link>
          <Link 
            href="/organizers" 
            className={`font-medium transition-colors hover:text-white ${pathname === '/organizers' ? 'text-white' : 'text-slate-400'}`}
          >
            Organizers
          </Link>
          <Link 
            href="/pricing" 
            className={`font-medium transition-colors hover:text-white ${pathname === '/pricing' ? 'text-white' : 'text-slate-400'}`}
          >
            Pricing
          </Link>
          <Link 
            href="/about" 
            className={`font-medium transition-colors hover:text-white ${pathname === '/about' ? 'text-white' : 'text-slate-400'}`}
          >
            About Us
          </Link>
          <Link 
            href="/contact" 
            className={`font-medium transition-colors hover:text-white ${pathname === '/contact' ? 'text-white' : 'text-slate-400'}`}
          >
            Contact
          </Link>
          {isLoggedIn && (
            <Link 
              href="/dashboard" 
              className={`font-medium transition-colors hover:text-white ${pathname.startsWith('/dashboard') ? 'text-white' : 'text-slate-400'}`}
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Right Auth & Utility controls */}
        <div className="flex items-center gap-2.5 md:gap-3.5">
          {/* Command Palette Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 hover:border-indigo-500/50 text-slate-400 hover:text-white transition-all cursor-pointer text-xs"
            title="Quick Search (Ctrl + K)"
          >
            <Search className="w-4 h-4 text-indigo-400" />
            <span className="hidden lg:inline">Search...</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 rounded bg-slate-800 border border-white/10 text-[10px] font-mono text-slate-300">
              ⌘K
            </kbd>
          </button>

          {/* Wishlist / Saved Events button */}
          <button
            onClick={() => setFavoritesOpen(true)}
            className="relative p-2 text-slate-400 hover:text-pink-400 transition-colors cursor-pointer rounded-full hover:bg-white/5"
            title="Saved Events Wishlist"
          >
            <Heart className={`w-5 h-5 ${favoriteCount > 0 ? 'fill-pink-500/30 text-pink-500' : ''}`} />
            {favoriteCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-pink-500 text-white rounded-full flex items-center justify-center text-[9px] font-extrabold shadow-sm shadow-pink-500/50">
                {favoriteCount}
              </span>
            )}
          </button>

          {isLoggedIn && user ? (
            <div className="flex items-center gap-3 md:gap-4">
              {/* Notification icon */}
              <Link href="/dashboard#notifications" className="relative p-2 text-slate-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-extrabold animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </Link>

              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-white/5 rounded-full hover:border-indigo-500 transition-colors cursor-pointer outline-none">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user.avatarUrl || ''} alt={user.name} />
                    <AvatarFallback className="bg-indigo-500/20 text-indigo-400">{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-semibold hidden sm:inline text-white">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-slate-900 border-white/10 text-slate-300">
                  <div className="px-3 py-2">
                    <p className="font-bold text-sm text-white">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded">
                      {user.role === 'USER' ? 'Attendee' : user.role.replace('_', ' ')}
                    </span>
                  </div>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem className="focus:bg-white/5 focus:text-white cursor-pointer" onClick={() => router.push('/dashboard')}>
                    <LayoutDashboard className="w-4 h-4 mr-2.5" /> Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem className="focus:bg-white/5 focus:text-white cursor-pointer" onClick={() => router.push('/dashboard#profile')}>
                    <UserCog className="w-4 h-4 mr-2.5" /> Edit Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem 
                    className="focus:bg-rose-500/10 focus:text-rose-400 text-rose-500 cursor-pointer"
                    onClick={() => logout()}
                  >
                    <LogOut className="w-4 h-4 mr-2.5" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-white/5" onClick={() => router.push('/login')}>
                Sign In
              </Button>
              <Button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:shadow-indigo-500/20 hover:shadow-lg transition-all" onClick={() => router.push('/login?tab=register')}>
                Get Started
              </Button>
            </div>
          )}

          {/* Mobile menu toggle */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-slate-400 hover:text-white hover:bg-white/5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 py-4 bg-slate-950 border-b border-white/5 flex flex-col gap-4">
          <Link 
            href="/" 
            className={`font-semibold py-2 transition-colors ${isHome ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            Home
          </Link>
          <Link 
            href="/events" 
            className={`font-semibold py-2 transition-colors ${isEvents ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            Explore Events
          </Link>
          <Link 
            href="/calendar" 
            className={`font-semibold py-2 transition-colors ${pathname === '/calendar' ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            Calendar
          </Link>
          <Link 
            href="/organizers" 
            className={`font-semibold py-2 transition-colors ${pathname === '/organizers' ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            Organizers
          </Link>
          <Link 
            href="/pricing" 
            className={`font-semibold py-2 transition-colors ${pathname === '/pricing' ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            Pricing
          </Link>
          <Link 
            href="/about" 
            className={`font-semibold py-2 transition-colors ${pathname === '/about' ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            About Us
          </Link>
          <Link 
            href="/contact" 
            className={`font-semibold py-2 transition-colors ${pathname === '/contact' ? 'text-indigo-400' : 'text-slate-300'}`}
          >
            Contact
          </Link>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setFavoritesOpen(true);
            }}
            className="flex items-center gap-2 font-semibold py-2 text-slate-300 hover:text-pink-400 transition-colors text-left cursor-pointer"
          >
            <Heart className="w-4 h-4 text-pink-500" />
            <span>Saved Wishlist ({favoriteCount})</span>
          </button>
          {isLoggedIn ? (
            <Link 
              href="/dashboard" 
              className="font-semibold py-2 text-slate-300"
            >
              Dashboard
            </Link>
          ) : (
            <div className="flex flex-col gap-2 mt-2 pt-4 border-t border-white/5">
              <Button variant="outline" className="w-full border-white/10" onClick={() => router.push('/login')}>
                Sign In
              </Button>
              <Button className="w-full bg-indigo-500 hover:bg-indigo-600" onClick={() => router.push('/login?tab=register')}>
                Get Started
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Slide-over Saved Events Modal */}
      <SavedEventsDrawer open={favoritesOpen} onOpenChange={setFavoritesOpen} />
      {/* Global Command Palette Quick Search */}
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
