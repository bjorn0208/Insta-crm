'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Zap, 
  Settings2,
  Instagram 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const routes = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Contacts', path: '/contacts', icon: Users },
  { name: 'Inbox', path: '/inbox', icon: MessageSquare },
  { name: 'Automations', path: '/automations', icon: Zap },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-black/40 backdrop-blur-md border-r border-white/5 z-40 hidden lg:flex flex-col">
      <div className="p-8">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-10 h-10 rounded-xl ig-gradient flex items-center justify-center shadow-lg shadow-[#ee2a7b]/20">
            <Instagram className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Insta<span className="text-brand-primary">CRM</span></span>
        </div>

        <nav className="space-y-2">
          {routes.map((route) => {
            const isActive = pathname === route.path;
            const Icon = route.icon;

            return (
              <Link 
                key={route.path} 
                href={route.path}
                className="relative block"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-brand-primary/10 rounded-xl border border-brand-primary/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                <div className={cn(
                  "relative flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors",
                  isActive ? "text-brand-primary" : "text-white/60 hover:text-white hover:bg-white/5"
                )}>
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{route.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="px-8 pb-8 mt-auto">
        <Link href="/settings" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors">
          <Settings2 className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </Link>
      </div>
    </aside>
  );
}
