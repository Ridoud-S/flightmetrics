// src/components/providers/AmplifyProvider.tsx
'use client';

import { useEffect, useState } from 'react';
import { Amplify } from 'aws-amplify';
import awsconfig from '@/aws-exports';

export function AmplifyProvider({ children }: { children: React.ReactNode }) {
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    try {
      Amplify.configure(awsconfig, { ssr: true });
      setIsConfigured(true);
    } catch (error) {
      console.error('Error configurando Amplify:', error);
    }
  }, []);

  if (!isConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-white">Inicializando...</div>
      </div>
    );
  }

  return <>{children}</>;
}