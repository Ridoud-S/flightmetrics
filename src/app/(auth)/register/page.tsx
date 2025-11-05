// src/app/(auth)/register/page.tsx - PROTEGIDO
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import AuthCard from '@/components/auth/AuthCard';
import RegisterForm from '@/components/auth/RegisterForm';
import ConfirmSignUpForm from '@/components/auth/ConfirmSignUpForm';

export default function RegisterPage() {
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { isAuthenticated, isLoading } = useAuth();

  // REDIRIGIR A /dashboard SI YA ESTÁ AUTENTICADO
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      window.location.href = '/dashboard';
    }
  }, [isAuthenticated, isLoading]);

  // Mostrar loading mientras verifica
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-white">Verificando autenticación...</div>
      </div>
    );
  }

  // Si está autenticado, no mostrar nada (será redirigido)
  if (isAuthenticated) {
    return null;
  }

  const handleSuccess = (userEmail: string) => {
    setEmail(userEmail);
    setNeedsConfirmation(true);
  };

  const handleBack = () => {
    setNeedsConfirmation(false);
  };

  if (needsConfirmation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <AuthCard
          title="Confirmar Email"
          description={`Ingresa el código que enviamos a ${email}`}
        >
          <ConfirmSignUpForm email={email} onBack={handleBack} />
        </AuthCard>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <AuthCard
        title="Crear Cuenta"
        description="FlightMetrics - Sistema de optimización aeronáutica"
      >
        <RegisterForm 
          onToggleMode={() => window.location.href = '/login'}
          onSuccess={handleSuccess}
        />
      </AuthCard>
    </div>
  );
}