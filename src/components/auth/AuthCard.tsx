// components/auth/AuthCard.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plane } from 'lucide-react';

interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <Card className="w-full max-w-md border-slate-700/50 bg-slate-900/80 backdrop-blur-xl shadow-2xl shadow-black/50 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <CardHeader className="space-y-4 pb-6">
        <div className="mx-auto h-14 w-14 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center ring-2 ring-blue-500/30 animate-in zoom-in duration-500 delay-150">
          <Plane className="h-7 w-7 text-blue-400 animate-in fade-in duration-500 delay-300" />
        </div>
        <CardTitle className="text-2xl text-center text-white font-bold animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
          {title}
        </CardTitle>
        <CardDescription className="text-center text-slate-400 animate-in fade-in duration-500 delay-300">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-6 animate-in fade-in duration-500 delay-400">
        {children}
      </CardContent>
    </Card>
  );
}