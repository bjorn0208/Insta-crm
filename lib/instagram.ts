const INSTAGRAM_BASE_URL = 'https://graph.facebook.com/v19.0';

export async function fetchInstagramData(accessToken: string) {
  try {
    // 1. Get the pages to find the IG Business Account
    const pagesRes = await fetch(`${INSTAGRAM_BASE_URL}/me/accounts?access_token=${accessToken}`);
    const pagesData = await pagesRes.json();
    
    if (!pagesData.data || pagesData.data.length === 0) {
      throw new Error('No Facebook pages found for this user.');
    }

    // 2. For each page, check if it has an Instagram Business Account
    const igAccounts = [];
    for (const page of pagesData.data) {
      const igRes = await fetch(`${INSTAGRAM_BASE_URL}/${page.id}?fields=instagram_business_account&access_token=${accessToken}`);
      const igData = await igRes.json();
      if (igData.instagram_business_account) {
        igAccounts.push(igData.instagram_business_account.id);
      }
    }

    if (igAccounts.length === 0) {
      // Maybe it's a basic account? Or user provided a specific ID?
      // For now, let's try to fetch /me which might work for Basic Display API if that's what the token is for
      const meRes = await fetch(`https://graph.instagram.com/me?fields=id,username,account_type&access_token=${accessToken}`);
      if (meRes.ok) {
        const meData = await meRes.json();
        return { type: 'basic', data: meData };
      }
      throw new Error('No Instagram Business account connected to the pages.');
    }

    // 3. Fetch data for the first IG Business Account
    const igId = igAccounts[0];
    
    // Fetch profile
    const profileRes = await fetch(`${INSTAGRAM_BASE_URL}/${igId}?fields=username,name,profile_picture_url,followers_count,follows_count&access_token=${accessToken}`);
    const profile = await profileRes.json();

    // Fetch conversations
    const convRes = await fetch(`${INSTAGRAM_BASE_URL}/${igId}/conversations?fields=participants,updated_time,messages{message,from,created_time}&access_token=${accessToken}`);
    const conversations = await convRes.json();

    return { 
      type: 'business',
      profile, 
      conversations: conversations.data || [] 
    };
  } catch (error) {
    console.error('Error fetching Instagram data:', error);
    throw error;
  }
}

export async function sendInstagramMessage(igId: string, recipientId: string, message: string, accessToken: string) {
  const res = await fetch(`${INSTAGRAM_BASE_URL}/${igId}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipient: { id: recipientId },
      message: { text: message },
      access_token: accessToken
    })
  });
  return res.json();
}
