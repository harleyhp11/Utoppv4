import { 
  Bell, Shield, Moon, Globe, HelpCircle, Info, LogOut, 
  ChevronRight, Smartphone, Eye 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function SettingsTab() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const settingsSections = [
    {
      title: 'Preferencias',
      items: [
        {
          icon: Bell,
          label: 'Notificaciones',
          subtitle: notifications ? 'Activadas' : 'Desactivadas',
          color: 'bg-blue-100 text-blue-600',
          toggle: true,
          value: notifications,
          onToggle: () => setNotifications(!notifications),
        },
        {
          icon: Moon,
          label: 'Modo Oscuro',
          subtitle: darkMode ? 'Activado' : 'Desactivado',
          color: 'bg-purple-100 text-purple-600',
          toggle: true,
          value: darkMode,
          onToggle: () => setDarkMode(!darkMode),
        },
        {
          icon: Globe,
          label: 'Idioma',
          subtitle: 'Español',
          color: 'bg-green-100 text-green-600',
        },
      ],
    },
    {
      title: 'Privacidad y Seguridad',
      items: [
        {
          icon: Shield,
          label: 'Privacidad',
          subtitle: 'Controla quién ve tu perfil',
          color: 'bg-amber-100 text-amber-600',
        },
        {
          icon: Eye,
          label: 'Visibilidad del Perfil',
          subtitle: 'Público',
          color: 'bg-teal-100 text-teal-600',
        },
        {
          icon: Smartphone,
          label: 'Dispositivos Conectados',
          subtitle: '1 dispositivo',
          color: 'bg-indigo-100 text-indigo-600',
        },
      ],
    },
    {
      title: 'Soporte',
      items: [
        {
          icon: HelpCircle,
          label: 'Centro de Ayuda',
          subtitle: 'Preguntas frecuentes',
          color: 'bg-cyan-100 text-cyan-600',
        },
        {
          icon: Info,
          label: 'Acerca de Utopp',
          subtitle: 'Versión 1.0.0 MVP',
          color: 'bg-gray-100 text-gray-600',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 px-6 pt-12 pb-8 rounded-b-[2rem] shadow-xl">
        <h1 className="text-2xl font-bold text-white mb-1">Ajustes</h1>
        <p className="text-white/70 text-sm">Personaliza tu experiencia</p>
      </div>

      {/* Settings Sections */}
      <div className="px-5 py-6 space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">
              {section.title}
            </h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={item.toggle ? item.onToggle : undefined}
                    className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50/50 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-[15px] font-semibold text-gray-900">{item.label}</p>
                      <p className="text-[12px] text-gray-400">{item.subtitle}</p>
                    </div>
                    {item.toggle ? (
                      <div
                        className={`w-11 h-6 rounded-full transition-colors duration-200 flex items-center px-0.5 ${
                          item.value ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
                            item.value ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-300" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-4 bg-white rounded-2xl shadow-sm border border-red-100 hover:bg-red-50/50 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-100 text-red-500">
            <LogOut className="w-5 h-5" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[15px] font-semibold text-red-600">Cerrar Sesión</p>
            <p className="text-[12px] text-gray-400">Salir de tu cuenta</p>
          </div>
        </button>

        {/* Footer */}
        <div className="text-center pt-4 pb-8">
          <p className="text-[11px] text-gray-300">Utopp MVP v1.0.0</p>
          <p className="text-[11px] text-gray-300">© 2024 UTEC</p>
        </div>
      </div>
    </div>
  );
}
