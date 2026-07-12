'use client';

import { FadeIn, GlassCard } from '@/components/ui/animations';
import { Search, Filter, MoreHorizontal, MessageCircle, ArrowUpRight, Loader2, RefreshCw } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Contacts() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchContacts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/contacts');
      const data = await res.json();
      setContacts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter(c => 
    c.username?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Contacts</h1>
          <p className="text-white/50 font-body mt-1">Manage all your Instagram leads and customers.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={fetchContacts}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/50 hover:text-white"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center space-x-2 text-sm font-medium">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="bg-brand-primary text-white px-5 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity text-sm">
            Add Contact
          </button>
        </div>
      </div>

      <FadeIn delay={0.1}>
        <GlassCard className="overflow-hidden">
          <div className="p-4 border-b border-white/10 relative">
            <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search contacts by handle or name..." 
              className="w-full bg-transparent border-none focus:outline-none pl-10 pr-4 py-2 text-sm text-white placeholder-white/40 font-body"
            />
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left font-body">
              <thead className="bg-white/[0.02] border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-xs font-medium text-white/50 uppercase tracking-wider">Profile</th>
                  <th className="px-6 py-4 text-xs font-medium text-white/50 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-medium text-white/50 uppercase tracking-wider">Followers</th>
                  <th className="px-6 py-4 text-xs font-medium text-white/50 uppercase tracking-wider">Last Interaction</th>
                  <th className="px-6 py-4 text-xs font-medium text-white/50 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {isLoading && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-white/30">
                      <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                      Loading contacts...
                    </td>
                  </tr>
                )}
                {!isLoading && filteredContacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <Image src={contact.avatar_url || `https://picsum.photos/seed/${contact.id}/40/40`} width={40} height={40} referrerPolicy="no-referrer" alt="" className="w-10 h-10 rounded-full bg-white/10" />
                        <div>
                          <div className="font-medium text-white group-hover:text-brand-primary transition-colors cursor-pointer">
                            @{contact.username}
                          </div>
                          <div className="text-xs text-white/50">{contact.name || 'IG User'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border
                        ${contact.status === 'Warm Lead' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : ''}
                        ${!contact.status || contact.status === 'New Lead' ? 'bg-brand-primary/10 text-brand-primary border-brand-primary/20' : ''}
                        ${contact.status === 'Customer' ? 'bg-green-500/10 text-green-400 border-green-500/20' : ''}
                        ${contact.status === 'Cold Lead' ? 'bg-white/5 text-white/60 border-white/10' : ''}
                      `}>
                        {contact.status || 'New Lead'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white/70">
                      {contact.followers_count || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white/50">
                      {new Date(contact.last_interaction).toLocaleDateString() || 'Never'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 text-white/40 hover:text-brand-primary hover:bg-brand-primary/10 rounded-lg transition-colors">
                          <MessageCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </FadeIn>
    </div>
  );
}
