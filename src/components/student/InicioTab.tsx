import { useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, Calendar, Heart, Share2, Bookmark, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import type { PublishedPost } from '@/components/organizer/MisOportunidades';

// ── Mock Feed Posts ──────────────────────────────────────────────────────────
const feedPosts: PublishedPost[] = [
  {
    id: '1',
    author: {
      name: 'IEEE UTEC',
      role: 'Organización estudiantil',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80',
    },
    type: 'Evento',
    typeColor: 'bg-violet-50 text-violet-700',
    subtype: 'Taller',
    subtypeColor: 'bg-purple-50 text-purple-600',
    images: [
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    title: 'Diseño básico de plantas solares',
    description: 'Aprende los fundamentos del diseño de sistemas de energía solar renovable. Incluye práctica en simuladores.',
    deadline: '6 de julio, 2025',
    primaryButton: '¡Inscríbete ahora!',
    hasSecondaryButton: true,
    secondaryButton: 'Más información',
  },
  {
    id: '2',
    author: {
      name: 'Oficina de Intercambios',
      role: 'UTEC Internacional',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
    },
    type: 'Internacional',
    typeColor: 'bg-blue-50 text-blue-700',
    subtype: 'Intercambio',
    subtypeColor: 'bg-indigo-50 text-indigo-600',
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    ],
    title: 'Intercambio estudiantil — TU Delft 2026',
    description: 'Postula para un semestre en la Universidad Tecnológica de Delft, Países Bajos. Becas parciales disponibles.',
    deadline: '15 de agosto, 2025',
    primaryButton: '¡Aplica ahora!',
    hasSecondaryButton: true,
    secondaryButton: 'Ver requisitos',
  },
  {
    id: '3',
    author: {
      name: 'Club de Innovación',
      role: 'Organización estudiantil',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
    },
    type: 'Proyecto',
    typeColor: 'bg-amber-50 text-amber-700',
    subtype: 'Startup',
    subtypeColor: 'bg-orange-50 text-orange-600',
    images: [
      'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
    ],
    title: 'Demo Day — Proyectos de Impacto Social',
    description: 'Presenta tu idea de negocio ante inversionistas y mentores. Premios en efectivo para los 3 mejores proyectos.',
    deadline: '20 de julio, 2025',
    primaryButton: 'Registrar equipo',
    hasSecondaryButton: false,
    secondaryButton: '',
  },
  {
    id: '4',
    author: {
      name: 'UTEC Career Center',
      role: 'Servicios estudiantiles',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
    },
    type: 'Convocatoria',
    typeColor: 'bg-emerald-50 text-emerald-700',
    subtype: 'Pasantía',
    subtypeColor: 'bg-teal-50 text-teal-600',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    ],
    title: 'Pasantías de Verano — Google Lima',
    description: 'Google abre convocatoria para pasantías en su oficina Lima. Para estudiantes de Ingeniería de Sistemas y Computación.',
    deadline: '30 de junio, 2025',
    primaryButton: '¡Postula ahora!',
    hasSecondaryButton: true,
    secondaryButton: 'Ver detalles',
  },
  {
    id: '5',
    author: {
      name: 'Bienestar UTEC',
      role: 'Organización estudiantil',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
    },
    type: 'Evento',
    typeColor: 'bg-violet-50 text-violet-700',
    subtype: 'Cultural',
    subtypeColor: 'bg-purple-50 text-purple-600',
    images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    ],
    title: 'Feria Gastronómica UTEC 2025',
    description: 'Disfruta de una tarde llena de sabores de todo el Perú. Stands de comida, música en vivo y actividades culturales.',
    deadline: '12 de julio, 2025',
    primaryButton: 'Ver programa',
    hasSecondaryButton: false,
    secondaryButton: '',
  },
];

// ── Single Post Card ─────────────────────────────────────────────────────────
function PostCard({ post }: { post: PublishedPost }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const prevSlide = () =>
    setActiveSlide((p) => (p === 0 ? post.images.length - 1 : p - 1));
  const nextSlide = () =>
    setActiveSlide((p) => (p === post.images.length - 1 ? 0 : p + 1));

  return (
    <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-gray-100">
      {/* Top: avatar + name + dots */}
      <div className="flex items-start justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-gray-100"
          />
          <div>
            <p className="text-[15px] font-bold text-gray-900 leading-tight">
              {post.author.name}
            </p>
            <p className="text-[13px] text-gray-400 leading-tight">
              {post.author.role}
            </p>
          </div>
        </div>
        <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Tags row */}
      <div className="flex gap-2 px-4 pb-3 flex-wrap">
        <span className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium ${post.typeColor}`}>
          {post.type}
        </span>
        <span className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium ${post.subtypeColor}`}>
          {post.subtype}
        </span>
      </div>

      {/* Image carousel */}
      <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
        <img
          src={post.images[activeSlide]}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        {post.images.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {post.images.length > 1 && (
        <div className="flex justify-center gap-2 py-3">
          {post.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`transition-all duration-200 rounded-full ${
                i === activeSlide
                  ? 'w-6 h-2.5 bg-gray-800'
                  : 'w-2.5 h-2.5 bg-gray-300'
              }`}
            />
          ))}
        </div>
      )}

      {/* Content area */}
      <div className="px-4 pb-5 pt-3">
        <h3 className="text-[18px] font-bold text-gray-900 mb-1">{post.title}</h3>
        <p className="text-[14px] text-gray-400 mb-4 line-clamp-2">{post.description}</p>

        {/* Divider */}
        <div className="border-t border-gray-100 mb-4" />

        {/* Date + quick actions */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-gray-500 text-[14px]">
            <Calendar className="w-4 h-4 shrink-0 text-gray-400" />
            <span>Fecha límite: {post.deadline}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLiked((v) => !v)}
              className="transition-transform active:scale-90"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  liked ? 'fill-red-500 text-red-500' : 'text-gray-400'
                }`}
              />
            </button>
            <button
              onClick={() => setSaved((v) => !v)}
              className="transition-transform active:scale-90"
            >
              <Bookmark
                className={`w-5 h-5 transition-colors ${
                  saved ? 'fill-blue-600 text-blue-600' : 'text-gray-400'
                }`}
              />
            </button>
            <button className="transition-transform active:scale-90">
              <Share2 className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors" />
            </button>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="space-y-2.5">
          <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-[15px] shadow-md shadow-blue-500/20 active:scale-[0.98] transition-transform">
            {post.primaryButton}
          </button>
          {post.hasSecondaryButton && (
            <button className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-medium text-[14px] hover:bg-gray-50 transition-colors active:scale-[0.98]">
              {post.secondaryButton}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Tab ─────────────────────────────────────────────────────────────────
export default function InicioTab({ extraPosts = [] }: { extraPosts?: PublishedPost[] }) {
  const [filter, setFilter] = useState<'todos' | 'recomendados'>('recomendados');
  const [searchQuery, setSearchQuery] = useState('');
  const topRef = useRef<HTMLDivElement>(null);

  // Scroll to top when a new extra post arrives
  useEffect(() => {
    if (extraPosts.length > 0) {
      topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [extraPosts.length]);

  const allPosts = [...extraPosts, ...feedPosts];

  const displayed = searchQuery.trim()
    ? allPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allPosts;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div ref={topRef} />
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-[2rem] shadow-xl">
        <h1 className="text-3xl font-bold text-white mb-2">¡Te puede interesar!</h1>
        <p className="text-white/90 mb-6">Descubre oportunidades perfectas para ti</p>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar oportunidades..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 pl-12 pr-14 rounded-2xl border-0 shadow-lg bg-white"
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Filter Toggle */}
      <div className="px-6 py-6">
        <div className="inline-flex bg-white rounded-2xl p-1 shadow-md border border-gray-100">
          <button
            onClick={() => setFilter('recomendados')}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              filter === 'recomendados'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Recomendados
          </button>
          <button
            onClick={() => setFilter('todos')}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              filter === 'todos'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Todos
          </button>
        </div>
      </div>

      {/* Feed */}
      <div className="px-6 pb-8 space-y-6">
        {displayed.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg font-medium">No se encontraron resultados</p>
            <p className="text-sm mt-1">Intenta con otra búsqueda</p>
          </div>
        ) : (
          displayed.map((post, index) => {
            const isNew = extraPosts.some((ep) => ep.id === post.id);
            return (
              <div
                key={post.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {isNew && (
                  <div className="absolute -top-2 left-4 z-10 px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-[11px] font-bold rounded-full shadow-md">
                    ✨ Nuevo
                  </div>
                )}
                <PostCard post={post} />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
