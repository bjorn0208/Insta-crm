import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  // This is a placeholder for the actual Instagram (Facebook Graph API) OAuth flow.
  // 
  // For a real integration, the flow is:
  // 1. Redirect to Facebook Dialog: https://www.facebook.com/v19.0/dialog/oauth
  // 2. Receive code callback.
  // 3. Exchange code for access token at graph.facebook.com/v19.0/oauth/access_token
  // 4. Fetch User Pages & Instagram Accounts.
  
  const clientId = process.env.INSTAGRAM_CLIENT_ID;
  const redirectUri = `${process.env.APP_URL}/api/auth/instagram/callback`;
  
  if (!clientId) {
    return NextResponse.json({ 
      error: "INSTAGRAM_CLIENT_ID is not configured in environment variables." 
    }, { status: 500 });
  }

  const authUrl = `https://www.facebook.com/v19.0/dialog/oauth?client_id=${clientId}&display=page&extras={"setup":{"channel":"IG_API_ONBOARDING"}}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=instagram_basic,instagram_manage_messages,pages_manage_metadata,pages_read_engagement`;

  return NextResponse.redirect(authUrl);
}
