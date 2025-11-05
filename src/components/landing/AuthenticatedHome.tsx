// src/components/landing/AuthenticatedHome.tsx
'use client';

import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plane, BarChart3, Fuel, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AuthenticatedHome() {
  const { user } = useAuth();
  const userName = user?.email?.split('@')[0] || 'Usuario';

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header personalizado */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 p-12 shadow-2xl mb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.1),transparent_70%)]"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-yellow-300 animate-pulse" />
              <span className="text-blue-100 text-sm font-medium">Bienvenido de vuelta</span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-3">
              Hola, {userName}!
            </h1>
            <p className="text-blue-100 text-xl max-w-2xl">
              Tu centro de control para optimizar tu operación aérea está listo
            </p>
          </div>
          <div className="absolute bottom-0 right-0 opacity-10">
            <Plane className="h-40 w-40 transform rotate-45" />
          </div>
        </div>

        {/* Stats rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Próximamente</CardTitle>
              <Plane className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">Dashboard</div>
              <p className="text-xs text-slate-400">En desarrollo</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Métricas</CardTitle>
              <BarChart3 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">Análisis</div>
              <p className="text-xs text-slate-400">Próximamente</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Combustible</CardTitle>
              <Fuel className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">Optimización</div>
              <p className="text-xs text-slate-400">En desarrollo</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white">Vuelos</CardTitle>
              <Calendar className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">Calendario</div>
              <p className="text-xs text-slate-400">Próximamente</p>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bienvenida */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">🎉 ¡Cuenta creada exitosamente!</CardTitle>
              <CardDescription className="text-slate-400">
                Tu viaje hacia la optimización aeronáutica comienza aquí
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-300">
                Hemos configurado tu cuenta y estás listo para comenzar. Mientras desarrollamos las funciones principales, puedes:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300">Explorar todas las características de la plataforma</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300">Familiarizarte con la interfaz</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300">Estar atento a las actualizaciones del dashboard</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Próximas funciones */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">🚀 Próximas Funcionalidades</CardTitle>
              <CardDescription className="text-slate-400">
                En lo que estamos trabajando
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Plane className="h-5 w-5 text-blue-400" />
                    <h4 className="text-white font-semibold">Gestión de Vuelos</h4>
                  </div>
                  <p className="text-slate-400 text-sm">
                    Registra y monitorea todos tus vuelos en tiempo real
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-3 mb-2">
                    <BarChart3 className="h-5 w-5 text-green-400" />
                    <h4 className="text-white font-semibold">Análisis Avanzado</h4>
                  </div>
                  <p className="text-slate-400 text-sm">
                    Métricas detalladas y reportes automáticos
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Fuel className="h-5 w-5 text-yellow-400" />
                    <h4 className="text-white font-semibold">Optimización IA</h4>
                  </div>
                  <p className="text-slate-400 text-sm">
                    Algoritmos inteligentes para reducir costos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA para explorar */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30">
            <CardContent className="py-12">
              <h3 className="text-3xl font-bold text-white mb-4">
                Mantente al día con las actualizaciones
              </h3>
              <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                Estamos trabajando arduamente para traerte las mejores herramientas de optimización aeronáutica.
                Te notificaremos cuando las nuevas funciones estén disponibles.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30 text-lg px-8 py-6 group"
              >
                Explorar Funciones
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}