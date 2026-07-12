import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(new URL('/settings?error=missing_code', request.url));
  }

  // TODO: Add the token exchange logic here.
  // const tokenResponse = await fetch(`https://graph.facebook.com/v19.0/oauth/access_token?...`);

  return NextResponse.redirect(new URL('/?success=instagram_connected', request.url));
}
