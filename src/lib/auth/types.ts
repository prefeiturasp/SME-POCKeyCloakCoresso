import { Session } from 'next-auth';
import { JWT } from 'next-auth/jwt';

export interface ExtendedToken extends JWT {
  accessToken?: string;
  refreshToken?: string;
  idToken?: string;
  expiresAt?: number;
}

export interface ExtendedSession extends Session {
  accessToken?: string;
  idToken?: string; 
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    roles?: string[];
  };
}