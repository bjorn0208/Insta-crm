'use client';

import { FadeIn, GlassCard } from '@/components/ui/animations';
import { Instagram, Link as LinkIcon, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const [isConnected, setIsConnected] = useState(false);

  // In a real app we would check a database or context for user connection state.
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-white/50 font-body mt-1">Manage your platform integrations and preferences.</p>
      </div>

      <FadeIn delay={0.1}>
        <GlassCard className="p-8">
          <div className="flex items-start justify-between border-b border-white/10 pb-6 mb-6">
            <div>
              <h2 className="text-lg font-bold flex items-center space-x-2">
                <Instagram className="w-5 h-5 text-brand-primary" />
                <span>Instagram Integration</span>
              </h2>
              <p className="text-sm text-white/50 font-body mt-1 max-w-md">
                Connect your Professional Instagram Account to manage DMs, track followers, and organize contacts directly from your CRM workspace.
              </p>
            </div>
            <div className="pt-1">
              {!isConnected ? (
                <a 
                  href="/api/auth/instagram"
                  className="bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity flex items-center space-x-2 whitespace-nowrap"
                >
                  <LinkIcon className="w-4 h-4" />
                  <span>Connect Account</span>
                </a>
              ) : (
                <div className="flex items-center space-x-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-xl text-sm font-medium border border-green-500/20">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Connected</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40">Requirements</h3>
            <ul className="space-y-3 font-body text-sm text-white/70">
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                <span>You must have an <strong>Instagram Creator or Business Account</strong>.</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Your Instagram account must be linked to a <strong>Facebook Page</strong>.</span>
              </li>
              <li className="flex items-start space-x-3">
                <ShieldAlert className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Allow access to messages to use the Inbox feature.</span>
              </li>
            </ul>
          </div>
        </GlassCard>
      </FadeIn>
    </div>
  );
}
