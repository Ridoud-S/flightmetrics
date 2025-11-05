// src/app/page.tsx
'use client';

import { useAuth } from '@/contexts/AuthContext';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import AuthenticatedHome from '@/components/landing/AuthenticatedHome';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();

  // Mostrar loading mientras verifica
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-white">Cargando...</div>
      </div>
    );
  }

  // Si está autenticado, mostrar home personalizado
  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950">
        <PublicNavbar />
        <AuthenticatedHome />
        <Footer />
      </div>
    );
  }

  // Si NO está autenticado, mostrar landing pública
  return (
    <div className="min-h-screen bg-slate-950">
      <PublicNavbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}