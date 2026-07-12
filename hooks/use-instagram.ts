'use client';

import { useState, useEffect } from 'react';

export function useInstagram() {
  const [profile, setProfile] = useState<any>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const syncData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/instagram/sync', { method: 'POST' });
      const data = await res.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      if (data.type === 'business') {
        setProfile(data.profile);
        setConversations(data.conversations);
      } else {
        setProfile(data.data);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Optionally auto-sync on load
    // syncData();
  }, []);

  return { profile, conversations, isLoading, error, syncData };
}
