// components/auth/ConfirmSignUpForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Key, ArrowLeft, AlertCircle } from 'lucide-react';
import { confirmUser, loginUser } from '@/lib/api/auth';
import { useAuth } from '@/contexts/AuthContext';

interface ConfirmSignUpFormProps {
  email: string;
  password?: string; // Para auto-login después de confirmar
  onBack: () => void;
}

export default function ConfirmSignUpForm({ email, password, onBack }: ConfirmSignUpFormProps) {
  const router = useRouter();
  const { checkAuth } = useAuth();
  const [confirmationCode, setConfirmationCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConfirmSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Usar la función confirmUser de tu API
      const result = await confirmUser(email, confirmationCode);
      
      if (!result.success) {
        setError(result.error || 'Error al confirmar código');
        return;
      }

      // Confirmación exitosa
      // Si tenemos la contraseña, hacer login automático
      if (password) {
        const loginResult = await loginUser(email, password);
        if (loginResult.success) {
          await checkAuth();
          router.push('/');
          return;
        }
      }
      
      // Si no hay contraseña, redirigir a login
      router.push('/login');
    } catch (err: any) {
      console.error('Error inesperado:', err);
      setError('Error inesperado al confirmar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleConfirmSignUp} className="space-y-5">
      <div className="space-y-2 animate-in fade-in slide-in-from-right-2 duration-500">
        <Label htmlFor="code" className="text-white font-medium">
          Código de confirmación
        </Label>
        <div className="relative group">
          <Key className="absolute left-3 top-3 h-5 w-5 text-blue-400/70 transition-colors group-focus-within:text-blue-400" />
          <Input
            id="code"
            type="text"
            placeholder="123456"
            value={confirmationCode}
            onChange={(e) => setConfirmationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            disabled={loading}
            className="pl-11 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all h-11 tracking-widest text-center text-lg font-mono"
            maxLength={6}
            required
          />
        </div>
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 animate-in fade-in zoom-in-95 duration-500 delay-100">
          <p className="text-xs text-blue-300">
            Te enviamos un código de confirmación a{' '}
            <strong className="text-blue-200">{email}</strong>
          </p>
        </div>
      </div>

      {error && (
        <Alert variant="destructive" className="bg-red-500/10 border-red-500/50 animate-in fade-in shake duration-500">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-red-400">
            {error}
          </AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        className="w-full h-11 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 delay-200"
        disabled={loading || confirmationCode.length !== 6}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Confirmando...
          </>
        ) : (
          'Confirmar Cuenta'
        )}
      </Button>

      <button
        type="button"
        className="w-full flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-slate-300 transition-all duration-200 hover:scale-105 animate-in fade-in duration-500 delay-300"
        onClick={onBack}
        disabled={loading}
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al registro
      </button>
    </form>
  );
}