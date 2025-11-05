// src/components/landing/Features.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart3, 
  Fuel, 
  Clock, 
  Shield, 
  TrendingUp, 
  Zap 
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Análisis en Tiempo Real',
    description: 'Monitorea todas las métricas de tus vuelos en tiempo real con dashboards interactivos y personalizables.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
  },
  {
    icon: Fuel,
    title: 'Optimización de Combustible',
    description: 'Reduce costos hasta un 15% con algoritmos de IA que optimizan el consumo de combustible.',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  {
    icon: Clock,
    title: 'Gestión de Tiempos',
    description: 'Planifica y optimiza horarios de vuelo con predicciones precisas basadas en datos históricos.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
  {
    icon: Shield,
    title: 'Seguridad Avanzada',
    description: 'Cumple con los estándares de seguridad aeronáutica más exigentes con encriptación de nivel empresarial.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Reportes Automáticos',
    description: 'Genera informes detallados automáticamente para análisis de rendimiento y auditorías.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
  },
  {
    icon: Zap,
    title: 'Integración Rápida',
    description: 'Conéctate con tus sistemas existentes en minutos, sin complicaciones técnicas.',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-slate-900/50 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/0 via-blue-950/10 to-slate-950/0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Características
            <span className="block text-blue-500 mt-2">Potentes y Flexibles</span>
          </h2>
          <p className="text-xl text-slate-400">
            Todo lo que necesitas para gestionar tu operación aérea de manera eficiente
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10 group animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-white text-xl">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}