// middleware.js
import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Zezwól na dostęp do stron HTML i plików statycznych
  // Sprawdź, czy ścieżka kończy się na .html, czy jest plikiem statycznym (z kropką), czy głównym katalogiem
  if (
    pathname === '/' ||
    pathname.endsWith('.html') ||
    pathname.includes('.') // dopasuj wszystkie pliki z rozszerzeniem (np. .png, .css, .js, .ico)
  ) {
    return NextResponse.next();
  }

  // 2. Zezwól na dostęp do wewnętrznych zasobów Next.js (jeśli są używane)
  if (pathname.startsWith('/_next/')) {
    return NextResponse.next();
  }

  // 3. Wszystkie pozostałe ścieżki (w tym wszystkie endpointy API, np. /api/...) są blokowane
  // Opcja A: Bezpośrednio zwróć stronę błędu (zalecane, prostsze)
  return NextResponse.rewrite(new URL('/content-unavailable.html', request.url));

  // Opcja B: Zwróć bezpośrednio kod statusu 403 (bez przekierowania)
  // return new NextResponse('Access Denied', { status: 403 });
}

// Konfiguracja matcher: uruchamiaj middleware dla wszystkich ścieżek, z wyjątkiem wewnętrznych żądań Next.js
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
