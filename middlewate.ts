import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export function middleware(_req: NextRequest) {
    const res = NextResponse.next();
    
    res.headers.set('X-Frame-Options', 'DENY');
    res.headers.set('X-Content-Type-Options', 'nosniff');
    res.headers.set('Referrer-Policy', 'no-referrer-when-downgrade');
    res.headers.set('Permissions-Policy', 'geolocation=()');
    res.headers.set(
        'Content-Security-Policy',
        "default-src 'self'; img-src 'self' data: https:; script-src 'self'; style-src 'self'; 'unsafe-inline';"
    )

    return res;
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};