// components/auth/AuthRedirect.tsx - OPTIMIZADO
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface AuthRedirectProps {
  to: string;
  requireAuth?: boolean;
}

export default function AuthRedirect({ to, requireAuth = true }: AuthRedirectProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Solo redirigir cuando la autenticación esté lista
    if (!isLoading) {
      if (requireAuth && !isAuthenticated) {
        console.log('Redirigiendo a login...');
        router.replace('/login');
      } else if (!requireAuth && isAuthenticated) {
        console.log('Redirigiendo a dashboard...');
        router.replace(to);
      }
    }
  }, [isAuthenticated, isLoading, requireAuth, router, to]);

  // No mostrar nada mientras verifica
  return null;
}