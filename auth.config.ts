import type { NextAuthConfig } from 'next-auth';

const PROTECTED = ['/keranjang', '/checkout', '/pesanan', '/wishlist'];

export const authConfig = {
  pages: { signIn: '/login' },
  session: { strategy: 'jwt' },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) ?? 'customer';
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const path = nextUrl.pathname;
      const isLoggedIn = !!auth?.user;
      const isAdmin = auth?.user?.role === 'admin';

      if (path.startsWith('/admin')) {
        if (!isLoggedIn) return false; // -> /login
        if (!isAdmin) return Response.redirect(new URL('/', nextUrl));
        return true;
      }
      if (PROTECTED.some((p) => path === p || path.startsWith(p + '/'))) return isLoggedIn;
      if (isLoggedIn && (path === '/login' || path === '/register')) {
        return Response.redirect(new URL(isAdmin ? '/admin' : '/', nextUrl));
      }
      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
