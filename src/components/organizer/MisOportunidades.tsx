import React, { useState, useEffect, useRef } from 'react';
import {
  MoreVertical, Eye, MousePointerClick, Pencil, ExternalLink,
  ChevronLeft, ChevronRight, Upload, X, Calendar, CheckCircle2,
  Search, FileText, ClipboardList, AlertCircle, Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ─── DATA TYPES ───────────────────────────────────────────
interface Participation {
  id: string;
  title: string;
  type: 'competencia' | 'conferencia' | 'voluntariado' | 'taller' | 'convocatoria';
  date: string;
  modality: 'virtual' | 'presencial';
  status: 'pendiente' | 'confirmada' | 'en_revision' | 'finalizada';
  image: string;
}

interface Publication {
  id: string;
  title: string;
  type: 'competencia' | 'conferencia' | 'voluntariado' | 'taller' | 'convocatoria';
  status: 'active' | 'closed';
  image: string;
  closeDate: string;
  views: number;
  clicks: number;
  confirmations: number;
}

// ─── MOCK DATA ────────────────────────────────────────────
const mockParticipations: Participation[] = [
  {
    id: 'p1',
    title: 'Hackathon de Inteligencia Artificial 2024',
    type: 'competencia',
    date: '15 Jul 2024',
    modality: 'presencial',
    status: 'confirmada',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=200&q=60',
  },
  {
    id: 'p2',
    title: 'Conferencia: El Futuro de la Energía Renovable',
    type: 'conferencia',
    date: '20 Jul 2024',
    modality: 'virtual',
    status: 'pendiente',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=200&q=60',
  },
  {
    id: 'p3',
    title: 'Voluntariado: Educación Digital para Comunidades',
    type: 'voluntariado',
    date: '10 Jun 2024',
    modality: 'presencial',
    status: 'finalizada',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=200&q=60',
  },
  {
    id: 'p4',
    title: 'Taller de Diseño UX/UI para Ingenieros',
    type: 'taller',
    date: '01 Jun 2024',
    modality: 'virtual',
    status: 'finalizada',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=60',
  },
];

const mockPublications: Publication[] = [
  {
    id: 'pub1',
    title: 'Hackathon de Inteligencia Artificial 2024',
    type: 'competencia',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=200&q=60',
    closeDate: '15 Jul 2024',
    views: 324,
    clicks: 87,
    confirmations: 42,
  },
  {
    id: 'pub2',
    title: 'Conferencia: El Futuro de la Energía Renovable',
    type: 'conferencia',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=200&q=60',
    closeDate: '20 Jul 2024',
    views: 189,
    clicks: 56,
    confirmations: 28,
  },
  {
    id: 'pub3',
    title: 'Voluntariado: Educación Digital para Comunidades',
    type: 'voluntariado',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=200&q=60',
    closeDate: '30 Jul 2024',
    views: 735,
    clicks: 144,
    confirmations: 21,
  },
  {
    id: 'pub4',
    title: 'Taller de Diseño UX/UI para Ingenieros',
    type: 'taller',
    status: 'closed',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=60',
    closeDate: '01 Jun 2024',
    views: 412,
    clicks: 124,
    confirmations: 67,
  },
  {
    id: 'pub5',
    title: 'Convocatoria de Becas de Investigación 2024',
    type: 'convocatoria',
    status: 'closed',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&q=60',
    closeDate: '15 May 2024',
    views: 588,
    clicks: 163,
    confirmations: 53,
  },
];

const kpiData = [
  { label: 'Publicaciones activas', value: 3, icon: FileText, color: 'from-blue-500 to-blue-600' },
  { label: 'Vistas totales', value: 1248, icon: Eye, color: 'from-purple-500 to-purple-600' },
  { label: 'Clics en postular', value: 287, icon: MousePointerClick, color: 'from-cyan-500 to-blue-500' },
  { label: 'Confirmaciones', value: 91, icon: CheckCircle2, color: 'from-emerald-500 to-green-500' },
];

// ─── HELPERS ──────────────────────────────────────────────
const typeLabels: Record<string, string> = {
  competencia: 'Competencia',
  conferencia: 'Conferencia',
  voluntariado: 'Voluntariado',
  taller: 'Taller',
  convocatoria: 'Convocatoria',
};

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  pendiente: { label: 'Pendiente', bg: 'bg-yellow-500/20', text: 'text-yellow-400' },
  confirmada: { label: 'Confirmada', bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
  en_revision: { label: 'En revisión', bg: 'bg-blue-500/20', text: 'text-blue-400' },
  finalizada: { label: 'Finalizada', bg: 'bg-white/10', text: 'text-white/60' },
};

// ─── WIZARD TYPES ─────────────────────────────────────────
const opportunityTypes = [
  { id: 'internacional', label: 'Oportunidad Internacional', icon: '🌎', description: 'Intercambios, pasantías, investigación exterior, programas 4+1', isSecondary: false },
  { id: 'eventos', label: 'Eventos', icon: '🎤', description: 'Conferencias, talleres, voluntariados, deportes, visitas académicas', isSecondary: false },
  { id: 'proyectos', label: 'Proyectos y Competencias', icon: '🏆', description: 'Investigaciones, hackatones, retos académicos', isSecondary: false },
  { id: 'convocatorias', label: 'Convocatorias y Programas', icon: '📋', description: 'Becas, empleos, prácticas, convocatorias institucionales', isSecondary: false },
  { id: 'publicacion', label: 'Publicación General', icon: '📄', description: 'Comunicados o información sin inscripción', isSecondary: true },
];

// Subtipos por tipo principal
const subtypesByType: Record<string, { id: string; label: string; icon?: string }[]> = {
  internacional: [
    { id: 'intercambio_academico', label: 'Intercambio académico', icon: '🎓' },
    { id: 'pasantia_internacional', label: 'Pasantía internacional', icon: '💼' },
    { id: 'investigacion_extranjero', label: 'Investigación en el extranjero', icon: '🔬' },
    { id: 'programa_4_1', label: 'Programa 4+1', icon: '📚' },
    { id: 'doble_titulacion', label: 'Doble titulación', icon: '🏆' },
    { id: 'curso_corto_internacional', label: 'Curso corto internacional', icon: '✈️' },
  ],
  eventos: [
    { id: 'conferencia', label: 'Conferencia', icon: '🎙️' },
    { id: 'taller', label: 'Taller', icon: '🛠️' },
    { id: 'voluntariado', label: 'Voluntariado', icon: '🤝' },
    { id: 'deportes', label: 'Deportes', icon: '⚽' },
    { id: 'visita_academica', label: 'Visita académica', icon: '🏛️' },
    { id: 'empleo', label: 'Empleo', icon: '💼' },
  ],
  proyectos: [
    { id: 'investigacion', label: 'Investigación', icon: '🔬' },
    { id: 'hackaton', label: 'Hackatón', icon: '💻' },
    { id: 'reto_academico', label: 'Reto académico', icon: '🧩' },
  ],
  convocatorias: [
    { id: 'beca', label: 'Beca', icon: '🎓' },
    { id: 'empleo', label: 'Empleo', icon: '💼' },
    { id: 'practicas', label: 'Prácticas', icon: '📋' },
    { id: 'convocatoria_institucional', label: 'Convocatoria institucional', icon: '🏫' },
  ],
  publicacion: [
    { id: 'comunicado', label: 'Comunicado', icon: '📢' },
    { id: 'informativo', label: 'Informativo', icon: '📰' },
    { id: 'aviso', label: 'Aviso', icon: '⚠️' },
    { id: 'otro', label: 'Otro', icon: '📄' },
  ],
};

type WizardStep = 'type' | 'subtype' | 'links' | 'info' | 'preview';

// Form data interface for all fields
interface FormDataState {
  // Step 1 - Info (common)
  title: string;
  description: string;
  requirements: string;
  image: string;
  // Step 2 - Config (dynamic)
  subtype: string;
  // Internacional - New simplified flow
  primaryLink: string;
  primaryButtonLabel: string;
  secondaryLink: string;
  secondaryButtonLabel: string;
  hasSecondaryButton: boolean;
  // Internacional - Legacy (kept for other types)
  country: string;
  institution: string;
  deadlineDate: string;
  postulationLink: string;
  // Eventos
  eventDate: string;
  eventTime: string;
  modality: 'presencial' | 'virtual' | 'hibrido' | '';
  location: string;
  eventLink: string;
  requiresRegistration: boolean;
  formLink: string;
  manualConfirmation: boolean;
  capacity: string;
  // Proyectos
  participationMode: 'individual' | 'equipo' | '';
  teamSize: string;
  startDate: string;
  closeDate: string;
  registrationLink: string;
  // Convocatorias
  benefits: string;
  // Publicacion General
  expirationDate: string;
  priority: 'normal' | 'importante';
  _imageDragging?: boolean;
  // Image adjustment
  imageScale?: number;
  imageOffsetX?: number;
  imageOffsetY?: number;
}

const initialFormData: FormDataState = {
  title: '',
  description: '',
  requirements: '',
  image: '',
  subtype: '',
  // Internacional - New simplified flow
  primaryLink: '',
  primaryButtonLabel: '¡Aplica ahora!',
  secondaryLink: '',
  secondaryButtonLabel: 'Más información',
  hasSecondaryButton: false,
  // Internacional - Legacy
  country: '',
  institution: '',
  deadlineDate: '',
  postulationLink: '',
  eventDate: '',
  eventTime: '',
  modality: '',
  location: '',
  eventLink: '',
  requiresRegistration: false,
  formLink: '',
  manualConfirmation: true,
  capacity: '',
  participationMode: '',
  teamSize: '',
  startDate: '',
  closeDate: '',
  registrationLink: '',
  benefits: '',
  expirationDate: '',
  priority: 'normal',
  imageScale: 1,
  imageOffsetX: 50,
  imageOffsetY: 50,
};

// ─── URL VALIDATION ───────────────────────────────────────
const isValidHttpsUrl = (url: string): boolean => {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

// ─── ANIMATED COUNTER HOOK ────────────────────────────────
function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return count;
}

// ─── SUB-COMPONENTS ───────────────────────────────────────
function KpiCard({ kpi, index }: { kpi: typeof kpiData[0]; index: number }) {
  const animatedValue = useCountUp(kpi.value, 1400);
  const Icon = kpi.icon;

  return (
    <div
      className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
    >
      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center mb-3 shadow-lg`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <p className="text-2xl font-bold text-white leading-none mb-1">
        {animatedValue.toLocaleString()}
      </p>
      <p className="text-[11px] text-white/45 font-medium leading-tight">{kpi.label}</p>
    </div>
  );
}

function ParticipationCard({ item, index }: { item: Participation; index: number }) {
  const status = statusConfig[item.status];

  return (
    <div
      className="flex gap-3 p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm active:scale-[0.98] transition-transform duration-150 cursor-pointer animate-in fade-in slide-in-from-bottom-2"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <div className="w-[72px] h-[72px] rounded-xl overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0 py-0.5">
        <h4 className="text-sm font-semibold text-white line-clamp-2 leading-tight mb-1.5">
          {item.title}
        </h4>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-400 text-[10px] font-medium">
            {typeLabels[item.type]}
          </span>
          <span className="text-white/35 text-[10px]">
            {item.date} · {item.modality === 'virtual' ? '🖥 Virtual' : '📍 Presencial'}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between py-0.5">
        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold ${status.bg} ${status.text}`}>
          {status.label}
        </span>
        <span className="text-white/30 text-[10px] font-medium">Ver detalle →</span>
      </div>
    </div>
  );
}

function PublicationCard({ item, index }: { item: Publication; index: number }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="flex gap-3 p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <div className="relative w-[72px] h-[72px] rounded-xl overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        <div className={`absolute top-1.5 left-1.5 w-2 h-2 rounded-full ${
          item.status === 'active' ? 'bg-emerald-400 shadow-lg shadow-emerald-400/50' : 'bg-white/40'
        }`} />
      </div>
      <div className="flex-1 min-w-0 py-0.5">
        <h4 className="text-sm font-semibold text-white line-clamp-1 leading-tight mb-1">
          {item.title}
        </h4>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-400 text-[10px] font-medium">
            {typeLabels[item.type]}
          </span>
          <span className="text-white/35 text-[10px]">
            Cierra: {item.closeDate}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3 text-white/30" />
            <span className="text-white/50 text-[10px] font-medium">{item.views}</span>
          </div>
          <div className="flex items-center gap-1">
            <MousePointerClick className="w-3 h-3 text-white/30" />
            <span className="text-white/50 text-[10px] font-medium">{item.clicks}</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-white/30" />
            <span className="text-white/50 text-[10px] font-medium">{item.confirmations}</span>
          </div>
        </div>
      </div>
      <div className="relative flex items-start pt-0.5">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center active:scale-90 transition-transform"
        >
          <MoreVertical className="w-4 h-4 text-white/50" />
        </button>
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
            <div className="absolute right-0 top-9 w-36 rounded-xl bg-[#1a1f2e] border border-white/10 shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              {[
                { label: 'Editar', icon: Pencil },
                { label: 'Ver preview', icon: ExternalLink },
                { label: 'Cerrar', icon: X },
                { label: 'Duplicar', icon: ClipboardList },
              ].map((action) => (
                <button
                  key={action.label}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 w-full px-3 py-2.5 text-white/70 text-xs hover:bg-white/5 transition-colors"
                >
                  <action.icon className="w-3.5 h-3.5" />
                  {action.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── REUSABLE INPUT COMPONENT ─────────────────────────────
function WizardInput({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  type = 'text',
  error,
  required = false,
  rows,
}: { 
  label: string; 
  value: string; 
  onChange: (val: string) => void; 
  placeholder?: string;
  type?: 'text' | 'url' | 'date' | 'time' | 'textarea';
  error?: string;
  required?: boolean;
  rows?: number;
}) {
  const hasError = !!error;
  
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
      <label className="text-white/60 text-sm mb-2 flex items-center gap-1.5">
        {label}
        {required && <span className="text-red-400 text-xs">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows || 3}
          className={`w-full bg-transparent text-white placeholder:text-white/30 outline-none resize-none ${hasError ? 'border-red-400' : ''}`}
        />
      ) : type === 'date' || type === 'time' ? (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full bg-transparent text-white outline-none [color-scheme:dark] ${hasError ? 'text-red-400' : ''}`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-transparent text-white text-lg font-medium placeholder:text-white/30 outline-none ${hasError ? 'text-red-400' : ''}`}
        />
      )}
      {hasError && (
        <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}

// ─── REUSABLE SELECT COMPONENT ────────────────────────────
function WizardSelect({ 
  label, 
  value, 
  onChange, 
  options,
  placeholder,
  required = false,
}: { 
  label: string; 
  value: string; 
  onChange: (val: string) => void; 
  options: { id: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
      <label className="text-white/60 text-sm mb-3 flex items-center gap-1.5">
        {label}
        {required && <span className="text-red-400 text-xs">*</span>}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              value === opt.id
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {!value && placeholder && (
        <p className="text-white/30 text-xs mt-2">{placeholder}</p>
      )}
    </div>
  );
}

// ─── REUSABLE TOGGLE COMPONENT ────────────────────────────
function WizardToggle({ 
  label, 
  description,
  value, 
  onChange,
  icon: Icon,
}: { 
  label: string; 
  description?: string;
  value: boolean; 
  onChange: (val: boolean) => void;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-white/60" />
            </div>
          )}
          <div>
            <h3 className="text-white font-semibold text-sm">{label}</h3>
            {description && <p className="text-white/50 text-xs">{description}</p>}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={`w-12 h-7 rounded-full transition-all duration-300 ${
            value ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-white/20'
          }`}
        >
          <div className={`w-5 h-5 rounded-full bg-white shadow-lg transition-transform duration-300 ${
            value ? 'translate-x-6' : 'translate-x-1'
          }`} />
        </button>
      </div>
    </div>
  );
}

// ─── PUBLISHED POST TYPE ──────────────────────────────────
export interface PublishedPost {
  id: string;
  author: { name: string; role: string; avatar: string };
  type: string;
  typeColor: string;
  subtype: string;
  subtypeColor: string;
  images: string[];
  title: string;
  description: string;
  deadline: string;
  primaryButton: string;
  hasSecondaryButton: boolean;
  secondaryButton: string;
}

// ─── MAIN COMPONENT ───────────────────────────────────────
interface MisOportunidadesProps {
  autoOpenWizard?: boolean;
  onWizardOpened?: () => void;
  onPublish?: (post: PublishedPost) => void;
}

// ─── Preview Card Component (matches the reference image style) ───────────────
function PreviewCardContent({
  formData,
  selectedType,
  carouselImages,
  getTypeLabel,
  getSubtypeLabel,
  getDisplayDate,
  handlePrevStep,
  handlePublish,
}: {
  formData: FormDataState;
  selectedType: string | null;
  carouselImages: string[];
  getTypeLabel: (t: string) => string;
  getSubtypeLabel: (t: string, s: string) => string;
  getDisplayDate: () => string;
  handlePrevStep: () => void;
  handlePublish: () => void;
}) {
  const [activeSlide, setActiveSlide] = React.useState(0);

  const prevSlide = () => setActiveSlide((p) => (p === 0 ? carouselImages.length - 1 : p - 1));
  const nextSlide = () => setActiveSlide((p) => (p === carouselImages.length - 1 ? 0 : p + 1));

  const tag1 = selectedType ? getTypeLabel(selectedType) : 'Oportunidad';
  const tag2 = formData.subtype && selectedType ? getSubtypeLabel(selectedType, formData.subtype) : null;

  const displayDate = formData.deadlineDate
    ? new Date(formData.deadlineDate + 'T00:00:00').toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })
    : getDisplayDate();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Section header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Vista previa</h1>
        <p className="text-white/60">Así se verá en el feed de estudiantes</p>
      </div>

      {/* ── White card matching reference image ── */}
      <div className="rounded-2xl overflow-hidden bg-white shadow-xl">

        {/* Top: avatar + name + dots */}
        <div className="flex items-start justify-between px-4 pt-4 pb-3">
          <div className="flex items-center gap-3">
            {/* Avatar with real profile photo */}
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80"
              alt="Perfil"
              className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-gray-100"
            />
            <div>
              <p className="text-[15px] font-bold text-gray-900 leading-tight">Andrés Villanueva</p>
              <p className="text-[13px] text-gray-400 leading-tight">Organizador UTEC</p>
            </div>
          </div>
          {/* Three-dot menu */}
          <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
            </svg>
          </button>
        </div>

        {/* Tags row */}
        <div className="flex gap-2 px-4 pb-3 flex-wrap">
          <span className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium ${
            selectedType === 'internacional'
              ? 'bg-blue-50 text-blue-700'
              : selectedType === 'eventos'
              ? 'bg-violet-50 text-violet-700'
              : selectedType === 'proyectos'
              ? 'bg-amber-50 text-amber-700'
              : selectedType === 'convocatorias'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-gray-100 text-gray-700'
          }`}>
            {tag1}
          </span>
          {tag2 && (
            <span className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium ${
              selectedType === 'internacional'
                ? 'bg-indigo-50 text-indigo-600'
                : selectedType === 'eventos'
                ? 'bg-purple-50 text-purple-600'
                : selectedType === 'proyectos'
                ? 'bg-orange-50 text-orange-600'
                : selectedType === 'convocatorias'
                ? 'bg-teal-50 text-teal-600'
                : 'bg-gray-100 text-gray-700'
            }`}>
              {tag2}
            </span>
          )}
        </div>

        {/* Image carousel */}
        <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
          <img
            src={carouselImages[activeSlide]}
            alt="Imagen de la publicación"
            className="w-full h-full"
            style={{
              objectFit: 'cover',
              objectPosition: carouselImages[activeSlide] === formData.image
                ? `${formData.imageOffsetX ?? 50}% ${formData.imageOffsetY ?? 50}%`
                : '50% 50%',
              transform: carouselImages[activeSlide] === formData.image
                ? `scale(${formData.imageScale ?? 1})`
                : undefined,
              transformOrigin: carouselImages[activeSlide] === formData.image
                ? `${formData.imageOffsetX ?? 50}% ${formData.imageOffsetY ?? 50}%`
                : undefined,
            }}
          />
          {/* Left arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {/* Right arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 py-3">
          {carouselImages.map((_, i) => (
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

        {/* Content area */}
        <div className="px-4 pb-5">
          <h3 className="text-[18px] font-bold text-gray-900 mb-1">
            {formData.title || 'Titulo'}
          </h3>
          <p className="text-[14px] text-gray-400 mb-4 line-clamp-2">
            {formData.description || 'Descripción'}
          </p>

          {/* Divider */}
          <div className="border-t border-gray-100 mb-4" />

          {/* Date */}
          {displayDate && displayDate !== 'Sin fecha' && (
            <div className="flex items-center gap-2 text-gray-500 text-[14px] mb-5">
              <Calendar className="w-4 h-4 shrink-0 text-gray-500" />
              <span>Fecha Límite: {displayDate}</span>
            </div>
          )}

          {/* CTA buttons */}
          <div className="space-y-2.5">
            <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-[15px] shadow-md shadow-blue-500/20">
              {formData.primaryButtonLabel || '¡Aplica ahora!'}
            </button>
            {formData.hasSecondaryButton && (
              <button className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-medium text-[14px] hover:bg-gray-50 transition-colors">
                {formData.secondaryButtonLabel || 'Más información'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Wizard actions */}
      <div className="flex gap-3">
        <Button onClick={handlePrevStep} variant="outline" className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl">
          <Pencil className="w-4 h-4 mr-2" />
          Editar
        </Button>
        <Button onClick={handlePublish} className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25">
          Publicar
        </Button>
      </div>
    </div>
  );
}

export default function MisOportunidades({ autoOpenWizard = false, onWizardOpened, onPublish }: MisOportunidadesProps) {
  const [mainTab, setMainTab] = useState<'participaciones' | 'publicaciones'>('participaciones');
  const [pubFilter, setPubFilter] = useState<'activas' | 'cerradas'>('activas');

  // Wizard state
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState<WizardStep>('type');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormDataState>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormDataState, string>>>({});
  const [showImageAdjust, setShowImageAdjust] = useState(false);

  useEffect(() => {
    if (autoOpenWizard) {
      setShowWizard(true);
      onWizardOpened?.();
    }
  }, [autoOpenWizard, onWizardOpened]);

  // Derived data
  const activeParticipations = mockParticipations.filter(
    (p) => p.status === 'confirmada' || p.status === 'pendiente' || p.status === 'en_revision'
  ).length;
  const finishedParticipations = mockParticipations.filter((p) => p.status === 'finalizada').length;

  const filteredPublications = mockPublications.filter((pub) =>
    pubFilter === 'activas' ? pub.status === 'active' : pub.status === 'closed'
  );

  // Wizard helpers
  const getTypeLabel = (type: string) => opportunityTypes.find((t) => t.id === type)?.label || type;
  const getTypeIcon = (type: string) => opportunityTypes.find((t) => t.id === type)?.icon || '📋';
  const getSubtypeLabel = (type: string, subtypeId: string) => {
    const subtypes = subtypesByType[type];
    return subtypes?.find((s) => s.id === subtypeId)?.label || subtypeId;
  };

  // Validation for Info step - simplified for all types (same as internacional)
  const validateInfoStep = (): boolean => {
    const newErrors: Partial<Record<keyof FormDataState, string>> = {};
    
    if (!formData.title.trim()) newErrors.title = 'El título es obligatorio';
    else if (formData.title.trim().length < 8) newErrors.title = 'El título debe tener al menos 8 caracteres';
    if (!formData.description.trim()) newErrors.description = 'La descripción es obligatoria';
    else if (formData.description.trim().length < 30) newErrors.description = 'La descripción debe tener al menos 30 caracteres';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation for links step (internacional only)
  const validateLinksStep = (): boolean => {
    const newErrors: Partial<Record<keyof FormDataState, string>> = {};
    
    if (!formData.primaryLink.trim()) {
      newErrors.primaryLink = 'El enlace es obligatorio';
    } else if (!isValidHttpsUrl(formData.primaryLink)) {
      newErrors.primaryLink = 'El enlace debe iniciar con https://';
    }
    
    if (formData.hasSecondaryButton) {
      if (!formData.secondaryButtonLabel.trim()) {
        newErrors.secondaryLink = 'El texto del botón es obligatorio';
      } else if (!isValidHttpsUrl(formData.secondaryLink)) {
        newErrors.secondaryLink = 'El enlace debe iniciar con https://';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const canProceedFromSubtype = !!formData.subtype;
  const canProceedFromLinks = !!(formData.primaryButtonLabel.trim() && isValidHttpsUrl(formData.primaryLink) &&
    (!formData.hasSecondaryButton || (formData.secondaryButtonLabel.trim() && isValidHttpsUrl(formData.secondaryLink))));

  const handleNextStep = () => {
    if (wizardStep === 'type' && selectedType) {
      setWizardStep('subtype');
    } else if (wizardStep === 'subtype' && formData.subtype) {
      setWizardStep('links');
    } else if (wizardStep === 'links' && validateLinksStep()) {
      setWizardStep('info');
    } else if (wizardStep === 'info' && validateInfoStep()) {
      setWizardStep('preview');
    }
  };

  const handlePrevStep = () => {
    setErrors({});
    if (wizardStep === 'subtype') setWizardStep('type');
    else if (wizardStep === 'links') setWizardStep('subtype');
    else if (wizardStep === 'info') setWizardStep('links');
    else if (wizardStep === 'preview') setWizardStep('info');
  };

  const typeColorMap: Record<string, string> = {
    internacional: 'bg-blue-50 text-blue-700',
    eventos: 'bg-violet-50 text-violet-700',
    proyectos: 'bg-amber-50 text-amber-700',
    convocatorias: 'bg-emerald-50 text-emerald-700',
    publicacion: 'bg-gray-50 text-gray-700',
  };
  const subtypeColorMap: Record<string, string> = {
    internacional: 'bg-indigo-50 text-indigo-600',
    eventos: 'bg-purple-50 text-purple-600',
    proyectos: 'bg-orange-50 text-orange-600',
    convocatorias: 'bg-teal-50 text-teal-600',
    publicacion: 'bg-gray-100 text-gray-600',
  };

  const handlePublish = () => {
    if (onPublish && selectedType) {
      const carouselImages = [
        formData.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&q=80',
      ];
      const displayDate = selectedType === 'convocatorias'
        ? formData.deadlineDate || 'Sin fecha'
        : selectedType === 'eventos'
        ? formData.eventDate || 'Sin fecha'
        : selectedType === 'proyectos'
        ? formData.closeDate || 'Sin fecha'
        : selectedType === 'publicacion'
        ? formData.expirationDate || 'Sin fecha'
        : '';
      onPublish({
        id: Date.now().toString(),
        author: {
          name: 'Andrés Villanueva',
          role: 'Organizador UTEC',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80',
        },
        type: getTypeLabel(selectedType),
        typeColor: typeColorMap[selectedType] || 'bg-gray-50 text-gray-700',
        subtype: formData.subtype ? getSubtypeLabel(selectedType, formData.subtype) : '',
        subtypeColor: subtypeColorMap[selectedType] || 'bg-gray-100 text-gray-600',
        images: carouselImages,
        title: formData.title,
        description: formData.description,
        deadline: displayDate,
        primaryButton: formData.primaryButtonLabel || '¡Inscríbete ahora!',
        hasSecondaryButton: formData.hasSecondaryButton,
        secondaryButton: formData.secondaryButtonLabel || '',
      });
    }
    setShowWizard(false);
    setWizardStep('type');
    setSelectedType(null);
    setFormData(initialFormData);
    setErrors({});
  };

  const resetWizard = () => {
    setShowWizard(false);
    setWizardStep('type');
    setSelectedType(null);
    setFormData(initialFormData);
    setErrors({});
  };

  // Get display date for preview
  const getDisplayDate = (): string => {
    if (selectedType === 'convocatorias') {
      return formData.deadlineDate || 'Sin fecha';
    } else if (selectedType === 'eventos') {
      return formData.eventDate || 'Sin fecha';
    } else if (selectedType === 'proyectos') {
      return formData.closeDate || 'Sin fecha';
    } else if (selectedType === 'publicacion') {
      return formData.expirationDate || 'Sin fecha';
    }
    // Internacional doesn't use dates in the new simplified flow
    return '';
  };

  // ─── WIZARD RENDER ─────────────────────────────────────
  const renderWizard = () => {
    if (!showWizard) return null;

    // All types now follow the same flow: type → subtype → links → info → preview
    const wizardSteps: WizardStep[] = ['type', 'subtype', 'links', 'info', 'preview'];
    
    const currentStepIndex = wizardSteps.indexOf(wizardStep);

    return (
      <div className="fixed inset-0 z-50 bg-[#0D1117] overflow-y-auto">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-600/30 via-purple-600/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-600/20 via-blue-600/10 to-transparent rounded-full blur-3xl" />
        
        {/* Header */}
        <div className="relative z-10 px-6 pt-14 pb-6">
          <div className="flex items-center justify-between">
            <button onClick={wizardStep === 'type' ? resetWizard : handlePrevStep} className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-2">
              {wizardSteps.map((step, index) => (
                <div 
                  key={step} 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    wizardStep === step 
                      ? 'w-8 bg-gradient-to-r from-blue-500 to-purple-500' 
                      : index < currentStepIndex 
                        ? 'bg-blue-500' 
                        : 'bg-white/20'
                  }`} 
                />
              ))}
            </div>
            <button onClick={resetWizard} className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="relative z-10 px-6 pb-8">
          {/* ════════════════════════════════════════════════════════════ */}
          {/* STEP 0: TYPE SELECTION (unchanged) */}
          {/* ════════════════════════════════════════════════════════════ */}
          {wizardStep === 'type' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Tipo de oportunidad</h1>
                <p className="text-white/60">Selecciona qué tipo de oportunidad deseas crear</p>
              </div>
              <div className="space-y-4">
                {opportunityTypes.map((type) => (
                  <button 
                    key={type.id} 
                    onClick={() => setSelectedType(type.id)} 
                    className={`w-full p-5 rounded-3xl border transition-all duration-300 ${
                      type.isSecondary 
                        ? (selectedType === type.id ? 'bg-[#0a0f14] border-white/20 shadow-md' : 'bg-[#0a0f14] border-white/5 hover:bg-[#0d1318]') 
                        : (selectedType === type.id ? 'bg-gradient-to-br from-blue-600/40 to-purple-600/40 border-blue-500/50 shadow-lg shadow-blue-500/20' : 'bg-white/5 border-white/10 hover:bg-white/10')
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`${type.isSecondary ? 'w-12 h-12 text-xl' : 'w-14 h-14 text-2xl'} rounded-2xl flex items-center justify-center ${
                        type.isSecondary 
                          ? (selectedType === type.id ? 'bg-white/15' : 'bg-white/5') 
                          : (selectedType === type.id ? 'bg-gradient-to-br from-blue-500 to-purple-500' : 'bg-white/10')
                      }`}>
                        {type.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className={`font-semibold text-white ${type.isSecondary ? 'text-base' : 'text-lg'}`}>{type.label}</h3>
                        <p className="text-white/50 text-sm">{type.description}</p>
                      </div>
                      {selectedType === type.id && (
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${type.isSecondary ? 'bg-white/20' : 'bg-gradient-to-br from-blue-500 to-purple-500'}`}>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <Button 
                onClick={handleNextStep} 
                disabled={!selectedType} 
                className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                Continuar
              </Button>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════ */}
          {/* STEP SUBTYPE: SUBTYPE SELECTION (all types) */}
          {/* ════════════════════════════════════════════════════════════ */}
          {wizardStep === 'subtype' && selectedType && subtypesByType[selectedType] && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Subtipo de oportunidad</h1>
                <p className="text-white/60">Selecciona el tipo específico</p>
              </div>
              <div className="space-y-3">
                {subtypesByType[selectedType].map((subtype) => (
                  <button 
                    key={subtype.id} 
                    onClick={() => setFormData({ ...formData, subtype: subtype.id })} 
                    className={`w-full p-4 rounded-2xl border transition-all duration-300 ${
                      formData.subtype === subtype.id 
                        ? 'bg-gradient-to-br from-blue-600/40 to-purple-600/40 border-blue-500/50 shadow-lg shadow-blue-500/20' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl text-xl flex items-center justify-center ${
                        formData.subtype === subtype.id 
                          ? 'bg-gradient-to-br from-blue-500 to-purple-500' 
                          : 'bg-white/10'
                      }`}>
                        {subtype.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-white text-base">{subtype.label}</h3>
                      </div>
                      {formData.subtype === subtype.id && (
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button onClick={handlePrevStep} variant="outline" className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl">
                  Atrás
                </Button>
                <Button 
                  onClick={handleNextStep} 
                  disabled={!canProceedFromSubtype} 
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════ */}
          {/* STEP LINKS: LINK CONFIGURATION (all types) */}
          {/* ════════════════════════════════════════════════════════════ */}
          {wizardStep === 'links' && selectedType && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Botones de acción</h1>
                <p className="text-white/60 text-sm">Configura los botones que verán los estudiantes en tu publicación</p>
              </div>

              {/* Botones configurados */}
              <div>
                <p className="text-white/70 text-sm font-medium mb-3">Botones configurados</p>
                <div className="space-y-3">

                  {/* Botón primario */}
                  <div className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                    formData.primaryButtonLabel.trim() && isValidHttpsUrl(formData.primaryLink)
                      ? 'border-emerald-500/50 bg-emerald-500/5'
                      : 'border-white/10 bg-white/5'
                  }`}>
                    {/* Label row */}
                    <div className={`px-4 pt-3 pb-2 border-b ${
                      formData.primaryButtonLabel.trim() && isValidHttpsUrl(formData.primaryLink)
                        ? 'border-emerald-500/20'
                        : 'border-white/5'
                    }`}>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={formData.primaryButtonLabel}
                          onChange={(e) => setFormData({ ...formData, primaryButtonLabel: e.target.value })}
                          placeholder="Texto del botón..."
                          className={`flex-1 bg-transparent font-semibold text-sm placeholder:text-white/25 outline-none transition-colors ${
                            formData.primaryButtonLabel.trim()
                              ? 'text-emerald-400'
                              : 'text-white/50'
                          }`}
                        />
                        {/* No delete for primary — always required */}
                        <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                          <span className="text-white/30 text-xs font-bold">1</span>
                        </div>
                      </div>
                    </div>
                    {/* URL row */}
                    <div className="px-4 py-3">
                      <input
                        type="url"
                        value={formData.primaryLink}
                        onChange={(e) => setFormData({ ...formData, primaryLink: e.target.value })}
                        placeholder="https://ejemplo.com"
                        className={`w-full bg-transparent text-sm placeholder:text-white/25 outline-none transition-colors ${
                          errors.primaryLink ? 'text-red-400' : isValidHttpsUrl(formData.primaryLink) ? 'text-white/60' : 'text-white/40'
                        }`}
                      />
                    </div>
                    {errors.primaryLink && (
                      <div className="px-4 pb-3">
                        <p className="text-red-400 text-xs flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.primaryLink}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Botón secundario (si está activado) */}
                  {formData.hasSecondaryButton ? (
                    <div className={`rounded-2xl border overflow-hidden transition-all duration-200 animate-in fade-in slide-in-from-top-2 duration-300 ${
                      formData.secondaryButtonLabel.trim() && isValidHttpsUrl(formData.secondaryLink)
                        ? 'border-emerald-500/50 bg-emerald-500/5'
                        : 'border-white/10 bg-white/5'
                    }`}>
                      {/* Label row */}
                      <div className={`px-4 pt-3 pb-2 border-b ${
                        formData.secondaryButtonLabel.trim() && isValidHttpsUrl(formData.secondaryLink)
                          ? 'border-emerald-500/20'
                          : 'border-white/5'
                      }`}>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={formData.secondaryButtonLabel}
                            onChange={(e) => setFormData({ ...formData, secondaryButtonLabel: e.target.value })}
                            placeholder="Texto del botón..."
                            className={`flex-1 bg-transparent font-semibold text-sm placeholder:text-white/25 outline-none transition-colors ${
                              formData.secondaryButtonLabel.trim()
                                ? 'text-emerald-400'
                                : 'text-white/50'
                            }`}
                          />
                          <button
                            onClick={() => setFormData({ ...formData, hasSecondaryButton: false, secondaryLink: '', secondaryButtonLabel: 'Más información' })}
                            className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-400 group-hover:text-red-300" />
                          </button>
                        </div>
                      </div>
                      {/* URL row */}
                      <div className="px-4 py-3">
                        <input
                          type="url"
                          value={formData.secondaryLink}
                          onChange={(e) => setFormData({ ...formData, secondaryLink: e.target.value })}
                          placeholder="https://ejemplo.com"
                          className={`w-full bg-transparent text-sm placeholder:text-white/25 outline-none transition-colors ${
                            errors.secondaryLink ? 'text-red-400' : isValidHttpsUrl(formData.secondaryLink) ? 'text-white/60' : 'text-white/40'
                          }`}
                        />
                      </div>
                      {errors.secondaryLink && (
                        <div className="px-4 pb-3">
                          <p className="text-red-400 text-xs flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.secondaryLink}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Botón para agregar segundo enlace */
                    <button
                      onClick={() => setFormData({ ...formData, hasSecondaryButton: true })}
                      className="w-full py-3 rounded-2xl border border-dashed border-white/20 bg-white/3 hover:bg-white/8 hover:border-white/30 transition-all duration-200 flex items-center justify-center gap-2 text-white/40 hover:text-white/60 text-sm"
                    >
                      <span className="text-lg leading-none">+</span>
                      Agregar segundo botón
                    </button>
                  )}
                </div>
              </div>

              {/* Helper text */}
              <p className="text-white/40 text-xs leading-relaxed px-1">
                Configura los botones de acción para tu publicación. Los bordes{' '}
                <span className="text-emerald-400 font-medium">verdes</span> indican que el campo es válido, los{' '}
                <span className="text-white/30">grises</span> necesitan completarse.
                Debes agregar enlaces válidos para continuar.
              </p>

              {/* Warning banner si hay campos incompletos */}
              {(!formData.primaryButtonLabel.trim() || !isValidHttpsUrl(formData.primaryLink) ||
                (formData.hasSecondaryButton && (!formData.secondaryButtonLabel.trim() || !isValidHttpsUrl(formData.secondaryLink)))) && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/25 animate-in fade-in duration-200">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <p className="text-amber-400/90 text-xs font-medium">
                    Todos los enlaces deben ser válidos para continuar
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button onClick={handlePrevStep} variant="outline" className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl">
                  Anterior
                </Button>
                <Button 
                  onClick={handleNextStep}
                  disabled={!canProceedFromLinks}
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </Button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════ */}
          {/* STEP INFO: INFORMACIÓN PRINCIPAL (simplified for all types) */}
          {/* ════════════════════════════════════════════════════════════ */}
          {wizardStep === 'info' && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Información principal</h1>
                <p className="text-white/60">Define los detalles básicos</p>
              </div>

              {/* Título */}
              <WizardInput
                label="Título"
                value={formData.title}
                onChange={(val) => setFormData({ ...formData, title: val })}
                placeholder={
                  selectedType === 'internacional' ? "Ej: Intercambio en TU Munich 2025" :
                  selectedType === 'eventos' ? "Ej: Conferencia de Inteligencia Artificial 2025" :
                  selectedType === 'proyectos' ? "Ej: Hackatón de Innovación Sostenible" :
                  selectedType === 'convocatorias' ? "Ej: Beca de Investigación 2025" :
                  "Ej: Comunicado importante para estudiantes"
                }
                error={errors.title}
                required
              />

              {/* Imagen de portada */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                <label className="text-white/60 text-sm mb-3 block">Imagen de portada</label>
                {formData.image ? (
                  <div className="relative aspect-video rounded-2xl overflow-hidden">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full"
                      style={{
                        objectFit: 'cover',
                        objectPosition: `${formData.imageOffsetX ?? 50}% ${formData.imageOffsetY ?? 50}%`,
                        transform: `scale(${formData.imageScale ?? 1})`,
                        transformOrigin: `${formData.imageOffsetX ?? 50}% ${formData.imageOffsetY ?? 50}%`,
                      }}
                    />
                    {/* Adjust button */}
                    <button
                      onClick={() => setShowImageAdjust(true)}
                      className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 hover:bg-black/70 transition-colors px-3 py-1.5 rounded-full"
                    >
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 10v2m0-2a2 2 0 100-4m0 4a2 2 0 110-4" /></svg>
                      <span className="text-white text-xs">Ajustar</span>
                    </button>
                    <button
                      onClick={() => setFormData({ ...formData, image: '', imageScale: 1, imageOffsetX: 50, imageOffsetY: 50 })}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                    <label className="absolute bottom-3 right-3 cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = URL.createObjectURL(file);
                            setFormData({ ...formData, image: url, imageScale: 1, imageOffsetX: 50, imageOffsetY: 50 });
                            setShowImageAdjust(true);
                          }
                        }}
                      />
                      <div className="flex items-center gap-1.5 bg-black/50 hover:bg-black/70 transition-colors px-3 py-1.5 rounded-full">
                        <Upload className="w-3.5 h-3.5 text-white" />
                        <span className="text-white text-xs">Cambiar</span>
                      </div>
                    </label>
                  </div>
                ) : (
                  <label
                    className={`w-full aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all duration-300 cursor-pointer ${
                      formData._imageDragging
                        ? 'border-blue-400 bg-blue-500/10'
                        : 'border-white/20 hover:border-blue-500/50 hover:bg-blue-500/5'
                    }`}
                    onDragOver={(e) => { e.preventDefault(); setFormData({ ...formData, _imageDragging: true }); }}
                    onDragLeave={() => setFormData({ ...formData, _imageDragging: false })}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files?.[0];
                      if (file && file.type.startsWith('image/')) {
                        const url = URL.createObjectURL(file);
                        setFormData({ ...formData, image: url, _imageDragging: false, imageScale: 1, imageOffsetX: 50, imageOffsetY: 50 });
                        setShowImageAdjust(true);
                      } else {
                        setFormData({ ...formData, _imageDragging: false });
                      }
                    }}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setFormData({ ...formData, image: url, imageScale: 1, imageOffsetX: 50, imageOffsetY: 50 });
                          setShowImageAdjust(true);
                        }
                      }}
                    />
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white/60" />
                    </div>
                    <div className="text-center">
                      <span className="text-white/80 text-sm font-medium block">Subir imagen</span>
                      <span className="text-white/40 text-xs mt-1 block">o arrastra y suelta aquí</span>
                    </div>
                  </label>
                )}
              </div>

              {/* Image Adjustment Modal */}
              {showImageAdjust && formData.image && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowImageAdjust(false)} />
                  <div className="relative w-full max-w-sm bg-[#0f172a] rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-10">
                    {/* Header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                      <h3 className="text-white font-semibold text-base">Ajustar imagen</h3>
                      <button onClick={() => setShowImageAdjust(false)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </div>

                    {/* Live preview */}
                    <div className="relative aspect-video overflow-hidden mx-5 mt-4 rounded-2xl bg-black/40">
                      <img
                        src={formData.image}
                        alt="Ajuste"
                        className="w-full h-full"
                        style={{
                          objectFit: 'cover',
                          objectPosition: `${formData.imageOffsetX ?? 50}% ${formData.imageOffsetY ?? 50}%`,
                          transform: `scale(${formData.imageScale ?? 1})`,
                          transformOrigin: `${formData.imageOffsetX ?? 50}% ${formData.imageOffsetY ?? 50}%`,
                        }}
                      />
                      {/* Grid overlay for positioning reference */}
                      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '33.33% 33.33%' }} />
                    </div>

                    {/* Controls */}
                    <div className="px-5 py-4 space-y-4">
                      {/* Zoom */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white/60 text-xs font-medium">Zoom</span>
                          <span className="text-white/40 text-xs">{Math.round((formData.imageScale ?? 1) * 100)}%</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <svg className="w-4 h-4 text-white/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" /></svg>
                          <input
                            type="range"
                            min="100"
                            max="250"
                            step="1"
                            value={Math.round((formData.imageScale ?? 1) * 100)}
                            onChange={(e) => setFormData({ ...formData, imageScale: Number(e.target.value) / 100 })}
                            className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:cursor-pointer"
                          />
                          <svg className="w-4 h-4 text-white/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                        </div>
                      </div>

                      {/* Horizontal position */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white/60 text-xs font-medium">Posición horizontal</span>
                          <span className="text-white/40 text-xs">{formData.imageOffsetX ?? 50}%</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <svg className="w-4 h-4 text-white/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            value={formData.imageOffsetX ?? 50}
                            onChange={(e) => setFormData({ ...formData, imageOffsetX: Number(e.target.value) })}
                            className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:cursor-pointer"
                          />
                          <svg className="w-4 h-4 text-white/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
                        </div>
                      </div>

                      {/* Vertical position */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white/60 text-xs font-medium">Posición vertical</span>
                          <span className="text-white/40 text-xs">{formData.imageOffsetY ?? 50}%</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <svg className="w-4 h-4 text-white/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11l7-7 7 7M5 19l7-7 7 7" /></svg>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            value={formData.imageOffsetY ?? 50}
                            onChange={(e) => setFormData({ ...formData, imageOffsetY: Number(e.target.value) })}
                            className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-pink-500 [&::-webkit-slider-thumb]:cursor-pointer"
                          />
                          <svg className="w-4 h-4 text-white/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" /></svg>
                        </div>
                      </div>

                      {/* Quick presets */}
                      <div>
                        <span className="text-white/60 text-xs font-medium mb-2 block">Centrado rápido</span>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: 'Superior', x: 50, y: 15 },
                            { label: 'Centro', x: 50, y: 50 },
                            { label: 'Inferior', x: 50, y: 85 },
                          ].map((p) => (
                            <button
                              key={p.label}
                              onClick={() => setFormData({ ...formData, imageOffsetX: p.x, imageOffsetY: p.y })}
                              className={`py-1.5 rounded-xl text-xs font-medium transition-colors ${
                                formData.imageOffsetX === p.x && formData.imageOffsetY === p.y
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white/10 text-white/60 hover:bg-white/20'
                              }`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 px-5 pb-5">
                      <button
                        onClick={() => setFormData({ ...formData, imageScale: 1, imageOffsetX: 50, imageOffsetY: 50 })}
                        className="flex-1 py-3 rounded-2xl bg-white/10 text-white/70 text-sm font-medium hover:bg-white/15 transition-colors"
                      >
                        Restablecer
                      </button>
                      <button
                        onClick={() => setShowImageAdjust(false)}
                        className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        Listo
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Descripción general */}
              <WizardInput
                label="Descripción"
                value={formData.description}
                onChange={(val) => setFormData({ ...formData, description: val })}
                placeholder="Describe la oportunidad (mínimo 30 caracteres)..."
                type="textarea"
                rows={3}
                error={errors.description}
                required
              />

              {/* Fecha límite (optional for all) */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                <label className="text-white/60 text-sm mb-3 block flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Fecha límite <span className="text-white/30">(opcional)</span>
                </label>
                <input
                  type="date"
                  value={formData.deadlineDate}
                  onChange={(e) => setFormData({ ...formData, deadlineDate: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-all [color-scheme:dark]"
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={handlePrevStep} variant="outline" className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl">
                  Atrás
                </Button>
                <Button 
                  onClick={handleNextStep}
                  disabled={!(formData.title.trim().length >= 8 && formData.description.trim().length >= 30)}
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Vista previa
                </Button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════ */}
          {/* STEP PREVIEW (with author info for all types) */}
          {/* ════════════════════════════════════════════════════════════ */}
          {wizardStep === 'preview' && (() => {
            // Carousel images — use user image + 3 placeholders for the dots
            const carouselImages = [
              formData.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
              'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
              'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
              'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&q=80',
            ];
            return (
              <PreviewCardContent
                formData={formData}
                selectedType={selectedType}
                carouselImages={carouselImages}
                getTypeLabel={getTypeLabel}
                getSubtypeLabel={getSubtypeLabel}
                getDisplayDate={getDisplayDate}
                handlePrevStep={handlePrevStep}
                handlePublish={handlePublish}
              />
            );
          })()}
        </div>
      </div>
    );
  };

  // ─── MAIN RENDER ────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0D1117] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-gradient-to-bl from-blue-600/25 via-purple-600/15 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-16 left-0 w-[260px] h-[260px] bg-gradient-to-br from-purple-600/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* ── HERO HEADER ── */}
      <div className="relative z-10 px-5 pt-14 pb-5">
        <h1 className="text-[28px] font-bold text-white leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Hola, Harley 👋
        </h1>
        <p className="text-white/50 text-sm mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
          Resumen de tu actividad
        </p>
      </div>

      {/* ── MAIN SEGMENTED CONTROL ── */}
      <div className="relative z-10 px-5 mb-5">
        <div className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-1.5 border border-white/[0.08]">
          <div className="flex">
            {(['participaciones', 'publicaciones'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setMainTab(tab)}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  mainTab === tab
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-white/45 hover:text-white/70'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── DYNAMIC CONTENT ── */}
      <div className="relative z-10 px-5 pb-32">
        {/* === PARTICIPACIONES TAB === */}
        {mainTab === 'participaciones' && (
          <div className="animate-in fade-in duration-300">
            {/* Summary chips */}
            <div className="flex gap-2 mb-5">
              {[
                { label: 'Activas', count: activeParticipations, color: 'from-blue-500/20 to-blue-500/10 text-blue-400 border-blue-500/20' },
                { label: 'Finalizadas', count: finishedParticipations, color: 'from-white/[0.06] to-white/[0.03] text-white/60 border-white/10' },
                { label: 'Guardadas', count: 2, color: 'from-purple-500/20 to-purple-500/10 text-purple-400 border-purple-500/20' },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className={`flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-br ${chip.color} border text-center`}
                >
                  <p className="text-lg font-bold leading-none mb-0.5">{chip.count}</p>
                  <p className="text-[10px] font-medium opacity-70">{chip.label}</p>
                </div>
              ))}
            </div>

            {/* Participation cards */}
            <div className="space-y-3">
              {mockParticipations.length > 0 ? (
                mockParticipations.map((item, idx) => (
                  <ParticipationCard key={item.id} item={item} index={idx} />
                ))
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-7 h-7 text-white/25" />
                  </div>
                  <p className="text-white/50 text-base font-medium mb-1">Aún no tienes participaciones</p>
                  <p className="text-white/30 text-sm">Explorar oportunidades en Inicio</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === PUBLICACIONES TAB === */}
        {mainTab === 'publicaciones' && (
          <div className="animate-in fade-in duration-300">
            {/* KPI Grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {kpiData.map((kpi, idx) => (
                <KpiCard key={kpi.label} kpi={kpi} index={idx} />
              ))}
            </div>

            {/* Sub-filter chips */}
            <div className="flex gap-2 mb-4">
              {(['activas', 'cerradas'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setPubFilter(f)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    pubFilter === f
                      ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white shadow-md shadow-blue-500/15 border border-blue-500/30'
                      : 'bg-white/[0.05] text-white/45 border border-white/[0.08] hover:text-white/70'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {/* Publication cards */}
            <div className="space-y-3">
              {filteredPublications.length > 0 ? (
                filteredPublications.map((item, idx) => (
                  <PublicationCard key={item.id} item={item} index={idx} />
                ))
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-7 h-7 text-white/25" />
                  </div>
                  <p className="text-white/50 text-base font-medium mb-1">Aún no has publicado oportunidades</p>
                  <p className="text-white/30 text-sm">Publica desde el botón + en Inicio</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Wizard Overlay */}
      {renderWizard()}
    </div>
  );
}
