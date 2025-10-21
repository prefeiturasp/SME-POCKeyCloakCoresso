import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth/keycloak';

export default NextAuth(authOptions);