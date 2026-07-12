'use client';

import { FadeIn, GlassCard } from '@/components/ui/animations';
import { Info, Image as ImageIcon, Paperclip, Send, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useInstagram } from '@/hooks/use-instagram';

export default function Inbox() {
  const { profile, conversations, isLoading } = useInstagram();
  const [selectedChatIndex, setSelectedChatIndex] = useState(0);
  const [messageText, setMessageText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const selectedConv = conversations?.[selectedChatIndex];
  const otherParticipant = selectedConv?.participants?.data?.find((p: any) => p.username !== profile?.username);

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedConv || isSending) return;

    setIsSending(true);
    try {
      const res = await fetch('/api/instagram/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId: otherParticipant.id,
          message: messageText,
          igId: profile.id
        })
      });
      const result = await res.json();
      if (result.error) throw new Error(result.error);
      
      setMessageText('');
      // In a real app, we'd optimistcally update the UI or re-fetch
    } catch (err) {
      alert('Failed to send message: ' + (err as any).message);
    } finally {
      setIsSending(false);
    }
  };

  const chats = conversations?.map((conv: any, i: number) => {
    const other = conv.participants.data.find((p: any) => p.username !== profile?.username);
    return {
      id: conv.id,
      handle: `@${other?.username || 'user'}`,
      message: conv.messages?.data[0]?.message || 'No messages',
      time: new Date(conv.updated_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: false, // You'd need more data for unread status
      avatar: `https://picsum.photos/seed/${conv.id}/40/40`
    };
  }) || [];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">Inbox</h1>
        <p className="text-white/50 font-body mt-1">Manage Direct Messages directly from your CRM.</p>
      </div>

      <FadeIn delay={0.1} className="flex-1 flex min-h-0">
        <GlassCard className="flex flex-1 overflow-hidden p-0 rounded-2xl">
          {/* Chat List */}
          <div className="w-80 border-r border-white/10 flex flex-col bg-white/[0.01]">
            <div className="p-4 border-b border-white/10">
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-primary"
              />
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {isLoading && <div className="p-8 text-center text-white/30"><Loader2 className="w-5 h-5 animate-spin mx-auto mb-2" /> Loading...</div>}
              {!isLoading && chats.length === 0 && <div className="p-8 text-center text-white/30">No conversations found.</div>}
              {chats.map((chat, i) => (
                <div 
                  key={chat.id} 
                  onClick={() => setSelectedChatIndex(i)}
                  className={`p-4 border-b border-white/5 cursor-pointer transition-colors duration-200 group
                  ${selectedChatIndex === i ? 'bg-gradient-to-r from-white/10 to-transparent border-l-[3px] border-l-brand-primary' : 'hover:bg-white/5 border-l-[3px] border-l-transparent'}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`rounded-full p-[2px] ${selectedChatIndex === i ? 'border-2 border-brand-primary' : 'border border-white/20'}`}>
                      <Image src={chat.avatar} width={40} height={40} referrerPolicy="no-referrer" alt="" className="w-10 h-10 rounded-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm text-white truncate">{chat.handle}</span>
                        <span className="text-[10px] text-white/40 italic">{chat.time}</span>
                      </div>
                      <p className={`text-xs truncate font-body mt-0.5 ${chat.unread ? 'text-brand-primary font-medium' : 'text-white/50'}`}>
                        {chat.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Interface */}
          <div className="flex-1 flex flex-col bg-bg-base/30">
            {!selectedConv ? (
               <div className="flex-1 flex items-center justify-center text-white/20 font-body">
                 Select a conversation to start messaging
               </div>
            ) : (
              <>
                {/* Header */}
                <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-white/[0.01]">
                  <div className="flex items-center space-x-3">
                    <Image src={chats[selectedChatIndex].avatar} width={32} height={32} referrerPolicy="no-referrer" alt="" className="w-8 h-8 rounded-full" />
                    <div>
                      <div className="font-medium text-sm text-white">{chats[selectedChatIndex].handle}</div>
                      <div className="text-[10px] text-green-400 flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                        <span>Active</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-white/50 hover:text-white transition-colors">
                    <Info className="w-5 h-5" />
                  </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col font-body">
                  {selectedConv.messages?.data?.slice().reverse().map((msg: any) => {
                    const isMe = msg.from?.username === profile?.username;
                    return (
                      <div key={msg.id} className={`flex items-start space-x-3 max-w-[80%] ${isMe ? 'self-end flex-row-reverse space-x-reverse' : ''}`}>
                        {!isMe && <Image src={chats[selectedChatIndex].avatar} width={32} height={32} referrerPolicy="no-referrer" alt="" className="w-8 h-8 rounded-full mt-1" />}
                        <div>
                          <div className={`${isMe ? 'bg-brand-primary text-white shadow-[0_4px_15px_rgba(var(--color-brand-primary),0.3)]' : 'bg-white/10 text-white backdrop-blur-sm border border-white/5'} text-sm px-4 py-2.5 rounded-2xl ${isMe ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}>
                            {msg.message}
                          </div>
                          <span className={`text-[10px] text-white/30 mt-1 block ${isMe ? 'text-right mr-2' : 'ml-2'}`}>
                            {new Date(msg.created_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/10 bg-white/[0.01]">
                  <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-xl p-2 px-3">
                    <button type="button" className="p-2 text-white/40 hover:text-white transition-colors">
                      <ImageIcon className="w-5 h-5" />
                    </button>
                    <button type="button" className="p-2 text-white/40 hover:text-white transition-colors">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <input 
                      type="text" 
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Type a message..." 
                      className="flex-1 bg-transparent border-none focus:outline-none text-sm text-white px-2 font-body"
                    />
                    <button 
                      type="submit"
                      disabled={!messageText.trim() || isSending}
                      className="p-2 bg-brand-primary text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </GlassCard>
      </FadeIn>
    </div>
  );
}
