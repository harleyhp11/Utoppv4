import { useState } from 'react';
import {
  Heart, Calendar, Edit, BookOpen, Star, TrendingUp,
  ChevronRight, Sparkles, Users, Award, Zap, Trophy,
  BarChart3, Clock
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function PerfilTab() {
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
  const [activeStatCard, setActiveStatCard] = useState<number | null>(null);

  const interests = [
    { id: 'tech', label: 'Tecnología', icon: Zap, color: 'from-cyan-400 to-blue-500' },
    { id: 'academic', label: 'Académico', icon: BookOpen, color: 'from-blue-500 to-indigo-600' },
    { id: 'cultural', label: 'Cultural', icon: Star, color: 'from-purple-500 to-pink-500' },
    { id: 'entrepreneurship', label: 'Emprendimiento', icon: TrendingUp, color: 'from-amber-400 to-orange-500' },
  ];

  const communities = [
    { id: 'add', name: 'Unirse', image: '', isAdd: true },
    { id: '1', name: 'IEEE UTEC', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&q=80' },
    { id: '2', name: 'Club Robótica', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=100&q=80' },
    { id: '3', name: 'Dev Club', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=100&q=80' },
    { id: '4', name: 'Innovación', image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&q=80' },
  ];

  const menuItems = [
    {
      icon: Heart,
      label: 'Eventos Guardados',
      subtitle: '8 eventos favoritos',
      iconBg: 'bg-gradient-to-br from-rose-400 to-pink-500',
      count: 8,
    },
    {
      icon: Calendar,
      label: 'Mis Inscripciones',
      subtitle: '12 eventos registrados',
      iconBg: 'bg-gradient-to-br from-blue-400 to-indigo-500',
      count: 12,
    },
    {
      icon: BookOpen,
      label: 'Mi Historial',
      subtitle: 'Actividades completadas',
      iconBg: 'bg-gradient-to-br from-violet-400 to-purple-500',
      count: 5,
    },
    {
      icon: Trophy,
      label: 'Logros',
      subtitle: '3 insignias obtenidas',
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500',
      count: 3,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Header Background */}
      <div className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5] via-[#6366F1] to-[#7C3AED]" />
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute top-10 -left-16 w-48 h-48 rounded-full bg-white/5" />
        <div className="absolute bottom-0 right-10 w-32 h-32 rounded-full bg-white/10" />

        <div className="relative px-6 pt-12 pb-28">
          {/* Top Row */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-xl font-semibold text-white/90" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Perfil
            </h1>
            <button className="w-9 h-9 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/25 transition-colors">
              <Edit className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Profile Info - Centered */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/30 to-white/10 p-[3px]">
                <Avatar className="w-full h-full border-2 border-white/50">
                  <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80" />
                  <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-400 text-white text-xl font-bold">VL</AvatarFallback>
                </Avatar>
              </div>
              {/* Online indicator */}
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-400 rounded-full border-[3px] border-[#4F46E5]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Valeria López
            </h2>
            <div className="flex items-center gap-2">
              <Badge className="bg-white/20 text-white/90 border-white/20 text-xs font-medium px-3 py-0.5 backdrop-blur-sm">
                <Sparkles className="w-3 h-3 mr-1" />
                {userProfile.career || 'Ingeniería de Software'}
              </Badge>
            </div>
            <p className="text-white/60 text-sm mt-1.5">Ciclo {userProfile.cycle || '5'} · UTEC</p>
          </div>
        </div>
      </div>

      {/* Stat Cards - Overlapping header */}
      <div className="px-5 -mt-16 mb-6 relative z-10">
        <div className="grid grid-cols-2 gap-3">
          {/* Events Attended Card */}
          <button
            onClick={() => setActiveStatCard(activeStatCard === 0 ? null : 0)}
            className={`bg-white rounded-2xl p-4 shadow-lg shadow-indigo-500/8 border border-white transition-all duration-200 active:scale-[0.97] ${
              activeStatCard === 0 ? 'ring-2 ring-indigo-400/50' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wide">Asistencia</span>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>
              12
            </p>
            <p className="text-[12px] text-gray-500 mt-0.5">Eventos este ciclo</p>
          </button>

          {/* Points/Streak Card */}
          <button
            onClick={() => setActiveStatCard(activeStatCard === 1 ? null : 1)}
            className={`bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-2xl p-4 shadow-lg shadow-purple-500/20 transition-all duration-200 active:scale-[0.97] ${
              activeStatCard === 1 ? 'ring-2 ring-purple-300/50' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-medium text-white/60 uppercase tracking-wide">Utopp Score</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
              847
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3 text-emerald-300" />
              <span className="text-[12px] text-white/70">+24 esta semana</span>
            </div>
          </button>

          {/* Hours Card */}
          <button
            onClick={() => setActiveStatCard(activeStatCard === 2 ? null : 2)}
            className={`bg-white rounded-2xl p-4 shadow-lg shadow-indigo-500/8 border border-white transition-all duration-200 active:scale-[0.97] ${
              activeStatCard === 2 ? 'ring-2 ring-indigo-400/50' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <Clock className="w-4 h-4 text-white" />
              </div>
              <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wide">Horas</span>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>
              36h
            </p>
            <p className="text-[12px] text-gray-500 mt-0.5">Formación extra</p>
          </button>

          {/* Connections Card */}
          <button
            onClick={() => setActiveStatCard(activeStatCard === 3 ? null : 3)}
            className={`bg-white rounded-2xl p-4 shadow-lg shadow-indigo-500/8 border border-white transition-all duration-200 active:scale-[0.97] ${
              activeStatCard === 3 ? 'ring-2 ring-indigo-400/50' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wide">Red</span>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>
              24
            </p>
            <p className="text-[12px] text-gray-500 mt-0.5">Conexiones</p>
          </button>
        </div>
      </div>

      {/* Communities Section */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[15px] font-semibold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Mis Comunidades
          </h3>
          <button className="text-[13px] font-medium text-[#4F46E5]">Ver todas</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {communities.map((community) => (
            <button
              key={community.id}
              className="flex flex-col items-center gap-1.5 min-w-[64px] group"
            >
              {community.isAdd ? (
                <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-indigo-300 flex items-center justify-center bg-indigo-50 group-hover:border-indigo-400 group-hover:bg-indigo-100 transition-colors">
                  <Users className="w-5 h-5 text-indigo-400" />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-white shadow-md group-hover:ring-indigo-200 transition-all">
                  <img
                    src={community.image}
                    alt={community.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <span className="text-[11px] font-medium text-gray-600 text-center leading-tight line-clamp-2 max-w-[64px]">
                {community.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Interests Chips */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[15px] font-semibold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Mis Intereses
          </h3>
          <button className="text-[13px] font-medium text-[#4F46E5]">Editar</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => {
            const Icon = interest.icon;
            return (
              <div
                key={interest.id}
                className={`flex items-center gap-1.5 bg-gradient-to-r ${interest.color} rounded-full px-3.5 py-1.5 shadow-sm`}
              >
                <Icon className="w-3.5 h-3.5 text-white" />
                <span className="text-[12px] font-medium text-white">{interest.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-5 mb-6">
        <h3 className="text-[15px] font-semibold text-gray-800 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Actividad
        </h3>
        <div className="space-y-2.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="w-full bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 border border-gray-100/80 flex items-center gap-3.5 hover:shadow-md transition-all duration-200 active:scale-[0.98]"
              >
                <div className={`w-11 h-11 ${item.iconBg} rounded-xl flex items-center justify-center shadow-sm`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[15px] font-semibold text-gray-900">{item.label}</h4>
                  <p className="text-[12px] text-gray-400">{item.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-gray-300">{item.count}</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievement Badge */}
      <div className="px-5 mb-8">
        <div className="bg-gradient-to-br from-[#4F46E5]/5 to-[#7C3AED]/10 rounded-2xl p-5 border border-indigo-100/50">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Award className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-[15px] font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Explorador Activo
              </h4>
              <p className="text-[12px] text-gray-500 mt-0.5">
                Has asistido a 12 eventos este ciclo. ¡Sigue así!
              </p>
              {/* Progress bar */}
              <div className="mt-2.5 w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full transition-all duration-1000"
                  style={{ width: '60%' }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-gray-400">12/20 eventos</span>
                <span className="text-[10px] font-medium text-[#4F46E5]">60%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom spacing for nav */}
      <div className="h-8" />
    </div>
  );
}
