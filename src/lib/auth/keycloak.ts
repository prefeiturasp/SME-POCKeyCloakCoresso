import NextAuth, { NextAuthOptions } from 'next-auth';
import KeycloakProvider from 'next-auth/providers/keycloak';
import { ExtendedSession, ExtendedToken } from './types';

export const authOptions: NextAuthOptions = {
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_ID!,
      clientSecret: process.env.KEYCLOAK_SECRET!,
      issuer: process.env.KEYCLOAK_ISSUER!,
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        (token as ExtendedToken).accessToken = account.access_token;
        (token as ExtendedToken).refreshToken = account.refresh_token;
        (token as ExtendedToken).idToken = account.id_token;
        (token as ExtendedToken).expiresAt = account.expires_at;
      }
      return token;
    },
    async session({ session, token }) {
      const extendedToken = token as ExtendedToken;
      console.log('Token no session:', extendedToken);
      const extendedSession: ExtendedSession = {
        ...session,
        accessToken: extendedToken.accessToken,
        idToken: extendedToken.idToken, // Adicionado
        user: {
          ...session.user,
          roles: []
        }
      };

      if (extendedToken.accessToken) {
        try {
          const payload = JSON.parse(atob(extendedToken.accessToken.split('.')[1]));
          console.log('Payload do JWT:', payload);
          extendedSession.user.roles =
            payload?.resource_access?.[process.env.KEYCLOAK_ID!]?.roles || [];
          console.log('Roles extraídas:', extendedSession.user.roles);
        } catch (error) {
          console.error('Erro ao parsear JWT:', error);
          extendedSession.user.roles = [];
        }
      }

      console.log('Sessão final:', extendedSession);
      return extendedSession;
    },
  },
};