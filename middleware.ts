import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
    const host = req.headers.get('host') || '';
    const subdomain = host.split('.')[0];
    const url = req.nextUrl;
    url.searchParams.set('tenant', subdomain);
    return NextResponse.rewrite(url);
}
