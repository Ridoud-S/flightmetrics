// components/ui/LoadingSpinner.tsx
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = "Cargando..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900">
      <Loader2 className="h-8 w-8 animate-spin text-blue-500 mb-4" />
      <p className="text-white text-lg">{message}</p>
    </div>
  );
}