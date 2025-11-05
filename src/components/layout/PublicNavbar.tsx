// src/components/layout/PublicNavbar.tsx
'use client';

import { Plane, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

export function PublicNavbar() {
  const { isAuthenticated, user, signOut } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="relative">
              <Plane className="h-8 w-8 text-blue-500 transform -rotate-45" />
              <div className="absolute inset-0 bg-blue-500/20 blur-xl"></div>
            </div>
            <span className="text-xl font-bold text-white">
              Flight<span className="text-blue-500">Metrics</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#features" 
              className="text-slate-300 hover:text-white transition-colors duration-200"
            >
              Características
            </a>
            <a 
              href="#benefits" 
              className="text-slate-300 hover:text-white transition-colors duration-200"
            >
              Beneficios
            </a>
            <a 
              href="#pricing" 
              className="text-slate-300 hover:text-white transition-colors duration-200"
            >
              Precios
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <User className="h-4 w-4" />
                  <span>{user?.email?.split('@')[0]}</span>
                </div>
                <Button
                  variant="ghost"
                  className="text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  onClick={signOut}
                >
                  <LogOut className="h-4 w-4" />
                  Cerrar Sesión
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => window.location.href = '/login'}
                >
                  Iniciar Sesión
                </Button>
                <Button
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30"
                  onClick={() => window.location.href = '/register'}
                >
                  Comenzar Gratis
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}