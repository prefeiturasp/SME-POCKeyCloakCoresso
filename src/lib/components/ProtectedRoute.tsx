import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect, ReactNode } from 'react';
import { ExtendedSession } from '../auth/types';

interface ProtectedRouteProps {
  allowedRoles: string[];
  children: ReactNode;
}

export default function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    if (status === 'unauthenticated') {
      router.push('/');
    } else if (status === 'authenticated') {
      const userRoles = (session as ExtendedSession)?.user?.roles || [];
      if (!allowedRoles.some((role) => userRoles.includes(role))) {
        router.push('/unauthorized');
      }
    }
  }, [status, session, router, allowedRoles]);

  if (status === 'loading') {
    return <p>Carregando...</p>;
  }

  return <>{children}</>;
}