'use client';

import { useEffect } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@/lib/amplify';

export default function Home() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
          {/* Header */}
          <nav className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-400">✈️ FlightMetrics</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-slate-300">{user?.signInDetails?.loginId}</span>
                  <button
                    onClick={signOut}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    Cerrar sesión
                  </button>
                </div>
              </div>
            </div>
          </nav>

          {/* Dashboard Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">
                Panel de Control
              </h1>
              <p className="text-slate-400">
                Optimización operativa de flotas aéreas
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <div className="text-slate-400 text-sm mb-1">Total Vuelos</div>
                <div className="text-3xl font-bold text-white">0</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <div className="text-slate-400 text-sm mb-1">Horas Totales</div>
                <div className="text-3xl font-bold text-white">0</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <div className="text-slate-400 text-sm mb-1">Combustible</div>
                <div className="text-3xl font-bold text-white">0 gal</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <div className="text-slate-400 text-sm mb-1">Eficiencia</div>
                <div className="text-3xl font-bold text-white">0%</div>
              </div>
            </div>

            {/* Welcome Message */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">
                ¡Bienvenido a FlightMetrics! 🚀
              </h2>
              <p className="text-slate-400">
                Tu dashboard está listo. Próximamente: gestión de vuelos y métricas en tiempo real.
              </p>
            </div>
          </div>
        </main>
      )}
    </Authenticator>
  );
}