'use client';

import { motion, useScroll } from 'motion/react';
import { useState, useEffect } from 'react';
import { Instagram, Search, Bell, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useInstagram } from '@/hooks/use-instagram';
import Image from 'next/image';

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const { profile } = useInstagram();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 20);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
        isScrolled 
          ? "bg-black/20 backdrop-blur-xl border-b border-white/5" 
          : "bg-transparent border-transparent"
      )}
    >
      {/* Search Bar - hidden on mobile, visible on lg */}
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-brand-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search contacts, messages..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-primary focus:bg-white/10 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 ml-auto">
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors relative">
          <Bell className="w-5 h-5 text-white/70" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-primary rounded-full"></span>
        </button>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <Settings className="w-5 h-5 text-white/70" />
        </button>
        
        <div className="h-8 w-8 rounded-full ig-gradient p-[2px] cursor-pointer">
          <div className="h-full w-full rounded-full bg-bg-base flex items-center justify-center overflow-hidden">
            {profile?.profile_picture_url ? (
              <Image src={profile.profile_picture_url} width={32} height={32} alt="Profile" className="rounded-full" />
            ) : (
              <span className="text-xs font-semibold text-white uppercase">{profile?.username?.substring(0, 2) || 'MP'}</span>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
