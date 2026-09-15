import { NextRequest, NextResponse } from 'next/server';
import { KEYS } from './constants/keys';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith(KEYS.ADMIN_PATH_PREFIX);

  if (!isAdminRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(KEYS.TOKEN_COOKIE_NAME)?.value;

  if (!token) {
    const loginUrl = new URL(KEYS.LOGIN_PATH, request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
