// src/components/auth/LoginForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Mail, Lock, AlertCircle } from 'lucide-react';
import { loginUser } from '@/lib/api/auth';
import { useAuth } from '@/contexts/AuthContext';

interface LoginFormProps {
  onToggleMode: () => void;
  onSuccess: (email: string, password?: string) => void;
}

export default function LoginForm({ onToggleMode, onSuccess }: LoginFormProps) {
  const router = useRouter();
  const { checkAuth } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await loginUser(email, password);
      
      if (!result.success) {
        if (result.needsConfirmation) {
          // Si necesita confirmación, mostrar formulario de confirmación
          onSuccess(email);
        } else {
          setError(result.error || 'Error al iniciar sesión');
        }
        return;
      }

      // Login exitoso
      await checkAuth(); // Actualizar contexto
      router.push('/'); // Redirigir a home
      
    } catch (err: any) {
      console.error('Error inesperado:', err);
      setError('Error inesperado al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignIn} className="space-y-5">
      <div className="space-y-2 animate-in fade-in slide-in-from-right-2 duration-500">
        <Label htmlFor="login-email" className="text-white font-medium">
          Email
        </Label>
        <div className="relative group">
          <Mail className="absolute left-3 top-3 h-5 w-5 text-blue-400/70 transition-colors group-focus-within:text-blue-400" />
          <Input
            id="login-email"
            type="email"
            placeholder="piloto@flightmetrics.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="pl-11 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all h-11"
            required
          />
        </div>
      </div>

      <div className="space-y-2 animate-in fade-in slide-in-from-right-2 duration-500 delay-100">
        <Label htmlFor="login-password" className="text-white font-medium">
          Contraseña
        </Label>
        <div className="relative group">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-blue-400/70 transition-colors group-focus-within:text-blue-400" />
          <Input
            id="login-password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="pl-11 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all h-11"
            required
          />
        </div>
        <div className="text-right animate-in fade-in duration-500 delay-200">
          <button
            type="button"
            className="text-sm text-blue-400 hover:text-blue-300 transition-all duration-200 hover:underline hover:scale-105"
          >
            ¿Olvidaste tu contraseña?
          </button>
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
        className="w-full h-11 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 delay-300"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Iniciando sesión...
          </>
        ) : (
          'Iniciar Sesión'
        )}
      </Button>

      <div className="relative animate-in fade-in duration-500 delay-400">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-700/50"></div>
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-slate-900/80 px-2 text-slate-500">
            ¿No tienes cuenta?
          </span>
        </div>
      </div>

      <button
        type="button"
        className="w-full text-sm text-blue-400 hover:text-blue-300 font-medium transition-all duration-200 hover:scale-105 animate-in fade-in duration-500 delay-500"
        onClick={onToggleMode}
        disabled={loading}
      >
        Regístrate aquí
      </button>
    </form>
  );
}