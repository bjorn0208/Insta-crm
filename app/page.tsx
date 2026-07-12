'use client';

import { FadeIn, GlassCard } from '@/components/ui/animations';
import { Users, UserPlus, MessageCircle, TrendingUp, ArrowUpRight, Instagram, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useInstagram } from '@/hooks/use-instagram';

export default function Dashboard() {
  const { profile, conversations, isLoading, error, syncData } = useInstagram();

  const stats = [
    { label: 'Followers', value: profile?.followers_count || '...', trend: '+0%', icon: Users },
    { label: 'Following', value: profile?.follows_count || '...', trend: '+0%', icon: UserPlus },
    { label: 'Messages', value: conversations?.length || '...', trend: '+0%', icon: MessageCircle, alert: conversations?.length > 0 },
    { label: 'Engagement', value: 'N/A', trend: '+0%', icon: TrendingUp },
  ];

  const chartData = [
    { name: 'Mon', followers: profile?.followers_count ? profile.followers_count - 10 : 4000 },
    { name: 'Tue', followers: profile?.followers_count ? profile.followers_count - 5 : 4200 },
    { name: 'Wed', followers: profile?.followers_count ? profile.followers_count - 8 : 4100 },
    { name: 'Thu', followers: profile?.followers_count ? profile.followers_count - 2 : 4500 },
    { name: 'Fri', followers: profile?.followers_count ? profile.followers_count : 4800 },
    { name: 'Sat', followers: profile?.followers_count ? profile.followers_count + 1 : 5100 },
    { name: 'Sun', followers: profile?.followers_count ? profile.followers_count + 5 : 5400 },
  ];

  const recentInteractions = conversations?.slice(0, 5).map((conv: any, i: number) => {
    const otherParticipant = conv.participants?.data?.find((p: any) => p.username !== profile?.username);
    return {
      id: conv.id || i,
      user: `@${otherParticipant?.username || 'user'}`,
      action: conv.messages?.data?.[0]?.message || 'No messages',
      time: new Date(conv.updated_time || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: `https://picsum.photos/seed/${conv.id}/40/40`
    };
  }) || [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Overview</h1>
          <p className="text-white/50 font-body mt-1">Welcome back. Here&apos;s what&apos;s happening on your Instagram today.</p>
        </div>
        <button 
          onClick={syncData}
          disabled={isLoading}
          className="bg-brand-primary text-white px-5 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity flex items-center space-x-2 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Instagram className="w-4 h-4" />}
          <span>{isLoading ? 'Syncing...' : 'Sync IG Data'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
          Error: {error}. Please make sure your token is correctly set in the environment.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 0.1}>
            <GlassCard className="p-6 relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-brand-primary/20 transition-colors border border-white/10 group-hover:border-brand-primary/30">
                  <stat.icon className="w-5 h-5 text-brand-primary" />
                </div>
                <div className={`flex items-center space-x-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                  <span>{stat.trend}</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-1 text-white">{stat.value}</h3>
              <p className="text-white/50 font-body text-sm">{stat.label}</p>
              
              {stat.alert && (
                <span className="absolute top-6 right-6 w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
              )}
            </GlassCard>
          </FadeIn>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <FadeIn delay={0.4} className="lg:col-span-2">
          <GlassCard className="p-8 min-h-[400px]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white">Audience Growth</h2>
              <button className="text-white/50 hover:text-brand-primary text-sm font-medium transition-colors border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/5">
                View Report
              </button>
            </div>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(58.5% .233 277.117)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="oklch(58.5% .233 277.117)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'oklch(20.5% 0 0)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: 'white' }}
                  />
                  <Area type="monotone" dataKey="followers" stroke="oklch(58.5% .233 277.117)" strokeWidth={3} fillOpacity={1} fill="url(#colorFollowers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </FadeIn>


        <FadeIn delay={0.5} className="lg:col-span-1">
          <GlassCard className="p-8 min-h-[400px] flex flex-col">
            <h2 className="text-xl font-bold mb-8 text-white">Recent Activity</h2>
            <div className="flex-1 space-y-6">
              {recentInteractions.map((interaction) => (
                <div key={interaction.id} className="flex items-center space-x-4 p-2 -mx-2 hover:bg-white/5 rounded-xl transition-all cursor-pointer border border-transparent hover:border-white/5">
                  <Image src={interaction.avatar} width={40} height={40} referrerPolicy="no-referrer" alt={interaction.user} className="w-10 h-10 rounded-full border border-white/20" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-white truncate">{interaction.user}</p>
                    <p className="text-white/50 text-xs font-body truncate">{interaction.action}</p>
                  </div>
                  <span className="text-[10px] text-white/30 italic">{interaction.time}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium">
              View All Activity
            </button>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}
