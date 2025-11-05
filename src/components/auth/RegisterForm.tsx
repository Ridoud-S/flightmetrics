// components/auth/RegisterForm.tsx
'use client';

import { useState } from 'react';
import { signUp, signIn } from 'aws-amplify/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react';

interface RegisterFormProps {
  onToggleMode: () => void;
  onSuccess: (email: string) => void;
}

export default function RegisterForm({ onToggleMode, onSuccess }: RegisterFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return null;
    if (pwd.length < 6) return { level: 'weak', label: 'Débil', color: 'red' };
    if (pwd.length < 10) return { level: 'medium', label: 'Media', color: 'yellow' };
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[!@#$%^&*]/.test(pwd)) {
      return { level: 'strong', label: 'Fuerte', color: 'green' };
    }
    return { level: 'medium', label: 'Media', color: 'yellow' };
  };

  const passwordStrength = getPasswordStrength(password);
  const passwordsMatch = password && confirmPassword && password === confirmPassword;
  const passwordsDontMatch = confirmPassword && password !== confirmPassword;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      const { isSignUpComplete } = await signUp({
        username: email,
        password,
        options: {
          userAttributes: { email }
        }
      });

      // Si el registro se completó automáticamente (sin confirmación)
      if (isSignUpComplete) {
        // Intentar hacer login automáticamente
        const { isSignedIn } = await signIn({ 
          username: email, 
          password 
        });
        
        if (isSignedIn) {
          router.push('/dashboard');
        }
      } else {
        // Si requiere confirmación, llamar a onSuccess para mostrar el formulario de confirmación
        onSuccess(email);
      }
    } catch (err: any) {
      setError(err.message || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-5">
      <div className="space-y-2 animate-in fade-in slide-in-from-right-2 duration-500">
        <Label htmlFor="email" className="text-white font-medium">
          Email
        </Label>
        <div className="relative group">
          <Mail className="absolute left-3 top-3 h-5 w-5 text-blue-400/70 transition-colors group-focus-within:text-blue-400" />
          <Input
            id="email"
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
        <Label htmlFor="password" className="text-white font-medium">
          Contraseña
        </Label>
        <div className="relative group">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-blue-400/70 transition-colors group-focus-within:text-blue-400" />
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="pl-11 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all h-11"
            required
          />
        </div>

        {passwordStrength && (
          <div className="mt-2 space-y-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex gap-1">
              <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                passwordStrength.level === 'weak' ? 'bg-red-500 scale-100' : 
                passwordStrength.level === 'medium' ? 'bg-yellow-500 scale-100' : 
                'bg-green-500 scale-100'
              }`} />
              <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 delay-75 ${
                passwordStrength.level !== 'weak' ? 
                  passwordStrength.level === 'medium' ? 'bg-yellow-500 scale-100' : 'bg-green-500 scale-100'
                : 'bg-slate-700 scale-95'
              }`} />
              <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 delay-150 ${
                passwordStrength.level === 'strong' ? 'bg-green-500 scale-100' : 'bg-slate-700 scale-95'
              }`} />
            </div>
            <p className={`text-xs font-medium transition-colors duration-300 ${
              passwordStrength.color === 'red' ? 'text-red-400' :
              passwordStrength.color === 'yellow' ? 'text-yellow-400' :
              'text-green-400'
            }`}>
              Fortaleza: {passwordStrength.label}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-2 animate-in fade-in slide-in-from-right-2 duration-500 delay-200">
        <Label htmlFor="confirmPassword" className="text-white font-medium">
          Confirmar Contraseña
        </Label>
        <div className="relative group">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-blue-400/70 transition-colors group-focus-within:text-blue-400" />
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
            className={`pl-11 pr-11 bg-slate-800/50 text-white placeholder:text-slate-500 focus:ring-2 transition-all h-11 ${
              passwordsDontMatch 
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30' 
                : 'border-slate-700 focus:border-blue-500 focus:ring-blue-500/30'
            }`}
            required
          />
          {passwordsMatch && (
            <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-green-500 animate-in zoom-in spin-in duration-300" />
          )}
          {passwordsDontMatch && (
            <AlertCircle className="absolute right-3 top-3 h-5 w-5 text-red-500 animate-in zoom-in duration-300" />
          )}
        </div>
        {passwordsDontMatch && (
          <p className="text-xs text-red-400 flex items-center gap-1 animate-in fade-in slide-in-from-top-1 duration-300">
            <AlertCircle className="h-3 w-3" />
            Las contraseñas no coinciden
          </p>
        )}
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
        disabled={loading || !!passwordsDontMatch}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Registrando...
          </>
        ) : (
          'Crear Cuenta'
        )}
      </Button>

      <div className="relative animate-in fade-in duration-500 delay-400">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-700/50"></div>
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-slate-900/80 px-2 text-slate-500">
            ¿Ya tienes cuenta?
          </span>
        </div>
      </div>

      <button
        type="button"
        className="w-full text-sm text-blue-400 hover:text-blue-300 font-medium transition-all duration-200 hover:scale-105 animate-in fade-in duration-500 delay-500"
        onClick={onToggleMode}
        disabled={loading}
      >
        Inicia sesión aquí
      </button>
    </form>
  );
}