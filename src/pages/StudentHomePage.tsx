import { useState, useCallback } from 'react';
import { Home, User, MoreVertical, Plus, X } from 'lucide-react';
import InicioTab from '@/components/student/InicioTab';
import PerfilTab from '@/components/student/PerfilTab';
import SettingsTab from '@/components/student/SettingsTab';
import MisOportunidades, { type PublishedPost } from '@/components/organizer/MisOportunidades';

type Tab = 'inicio' | 'publicar' | 'perfil' | 'ajustes';

export default function StudentHomePage() {
  const [activeTab, setActiveTab] = useState<Tab>('inicio');
  const [triggerWizard, setTriggerWizard] = useState(false);
  const [extraPosts, setExtraPosts] = useState<PublishedPost[]>([]);

  const handlePlusClick = () => {
    setTriggerWizard(true);
    setActiveTab('publicar');
  };

  const handleWizardOpened = useCallback(() => {
    setTriggerWizard(false);
  }, []);

  const handleClosePublicar = () => {
    setActiveTab('inicio');
    setTriggerWizard(false);
  };

  const handlePublish = useCallback((post: PublishedPost) => {
    setExtraPosts((prev) => [post, ...prev]);
    setActiveTab('inicio');
    setTriggerWizard(false);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'inicio' && <InicioTab extraPosts={extraPosts} />}
        {activeTab === 'publicar' && (
          <div className="relative">
            {/* Close button to return to feed */}
            <button
              onClick={handleClosePublicar}
              className="fixed top-4 right-4 z-50 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <MisOportunidades
              autoOpenWizard={triggerWizard}
              onWizardOpened={handleWizardOpened}
              onPublish={handlePublish}
            />
          </div>
        )}
        {activeTab === 'perfil' && <PerfilTab />}
        {activeTab === 'ajustes' && <SettingsTab />}
      </div>

      {/* Bottom Navigation - Clean White Style matching reference */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="max-w-md mx-auto">
          <div className="flex items-end justify-around px-4 pt-2 pb-3">
            {/* Utopp Logo / Brand */}
            <button
              onClick={() => setActiveTab('inicio')}
              className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  activeTab === 'inicio'
                    ? 'bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] shadow-md shadow-purple-500/20'
                    : 'bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]'
                }`}
              >
                <span
                  className="text-[15px] font-black text-white"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  U
                </span>
              </div>
            </button>

            {/* Home / Feed */}
            <button
              onClick={() => setActiveTab('inicio')}
              className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  activeTab === 'inicio'
                    ? 'bg-purple-50'
                    : 'hover:bg-gray-50'
                }`}
              >
                <Home
                  className={`w-[22px] h-[22px] transition-colors ${
                    activeTab === 'inicio' ? 'text-[#4F46E5]' : 'text-gray-400'
                  }`}
                  strokeWidth={activeTab === 'inicio' ? 2.2 : 1.8}
                />
              </div>
            </button>

            {/* Center + Button - Elevated */}
            <button
              onClick={handlePlusClick}
              className="flex items-center justify-center w-14 h-14 -mt-5 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-violet-600 shadow-xl shadow-purple-500/30 active:scale-90 transition-transform duration-150 ring-4 ring-white"
            >
              <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
            </button>

            {/* Profile */}
            <button
              onClick={() => setActiveTab('perfil')}
              className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  activeTab === 'perfil'
                    ? 'bg-purple-50'
                    : 'hover:bg-gray-50'
                }`}
              >
                <User
                  className={`w-[22px] h-[22px] transition-colors ${
                    activeTab === 'perfil' ? 'text-[#4F46E5]' : 'text-gray-400'
                  }`}
                  strokeWidth={activeTab === 'perfil' ? 2.2 : 1.8}
                />
              </div>
            </button>

            {/* Settings / More */}
            <button
              onClick={() => setActiveTab('ajustes')}
              className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  activeTab === 'ajustes'
                    ? 'bg-purple-50'
                    : 'hover:bg-gray-50'
                }`}
              >
                <MoreVertical
                  className={`w-[22px] h-[22px] transition-colors ${
                    activeTab === 'ajustes' ? 'text-[#4F46E5]' : 'text-gray-400'
                  }`}
                  strokeWidth={activeTab === 'ajustes' ? 2.2 : 1.8}
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
