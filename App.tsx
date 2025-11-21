import React, { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { InspirationGen } from './components/InspirationGen';
import { RoomVisualizer } from './components/RoomVisualizer';
import { Calculator } from './components/Calculator';
import { Notebook } from './components/Notebook';
import { ProposalBuilder } from './components/ProposalBuilder';
import { StyleMatcher } from './components/StyleMatcher';
import { CareGuide } from './components/CareGuide';
import { AppMode } from './types';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  X, 
  Eye, 
  Globe, 
  Instagram, 
  NotebookPen, 
  Calculator as CalcIcon, 
  CircleDollarSign, 
  Palette, 
  Sparkles,
  Bot,
  ChevronLeft,
  Phone
} from 'lucide-react';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) setMode(AppMode.HOME); // Reset to home when opening
  };

  const goBack = () => {
    setMode(AppMode.HOME);
  };

  const MenuItem = ({ 
    icon: Icon, 
    label, 
    desc, 
    onClick, 
    colorClass = "bg-stone-100 text-stone-600" 
  }: { 
    icon: any, 
    label: string, 
    desc: string, 
    onClick: () => void, 
    colorClass?: string 
  }) => (
    <button 
      onClick={onClick}
      className="flex items-center gap-4 p-4 bg-white border border-stone-100 rounded-2xl shadow-sm hover:shadow-md hover:border-amber-200 transition-all text-left group w-full"
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass} group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      <div>
        <h3 className="font-bold text-stone-800 group-hover:text-amber-700 transition-colors">{label}</h3>
        <p className="text-xs text-stone-400 leading-tight">{desc}</p>
      </div>
    </button>
  );

  return (
    <div className="font-sans">
      
      {/* Widget Container */}
      <div 
        className={`fixed z-50 transition-all duration-300 ease-in-out shadow-2xl flex flex-col overflow-hidden
          ${isOpen 
            ? 'bottom-0 right-0 w-full h-full md:bottom-24 md:right-6 md:w-[450px] md:h-[700px] md:rounded-3xl opacity-100 scale-100' 
            : 'bottom-6 right-6 w-0 h-0 opacity-0 scale-50 pointer-events-none'
          }
          bg-stone-50 border border-stone-200
        `}
      >
        {/* Header */}
        <div className="bg-stone-900 text-white p-4 flex items-center justify-between flex-shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            {mode !== AppMode.HOME && (
              <button onClick={goBack} className="p-1 hover:bg-stone-700 rounded-full transition-colors">
                <ChevronLeft size={24} />
              </button>
            )}
            <div>
              <h1 className="font-serif font-bold flex items-center gap-2">
                <Bot size={20} className="text-amber-500" />
                Bağdat Perde
              </h1>
              <p className="text-[10px] text-stone-400 uppercase tracking-wider">Yapay Zeka Asistanı</p>
            </div>
          </div>
          <button onClick={toggleOpen} className="p-2 hover:bg-stone-700 rounded-full transition-colors md:hidden">
            <X size={24} />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-hidden relative bg-stone-50">
          
          {/* HOME MENU */}
          {mode === AppMode.HOME && (
            <div className="h-full overflow-y-auto p-4 space-y-3 scrollbar-hide">
              
              {/* Hero Welcome */}
              <div className="bg-amber-600 text-white p-6 rounded-2xl mb-6 shadow-lg relative overflow-hidden">
                 <div className="absolute -right-4 -top-4 opacity-20">
                   <Sparkles size={100} />
                 </div>
                 <h2 className="text-xl font-serif font-bold mb-2">Hoş Geldiniz!</h2>
                 <p className="text-amber-100 text-sm">Size nasıl yardımcı olabilirim? Aşağıdaki menüden bir işlem seçin.</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <MenuItem 
                  icon={MessageSquare} 
                  label="Akıllı Danışman" 
                  desc="Sorularınızı sorun, anında cevap alın."
                  onClick={() => setMode(AppMode.CHAT)}
                  colorClass="bg-blue-100 text-blue-600"
                />
                <MenuItem 
                  icon={Eye} 
                  label="Sanal Deneme" 
                  desc="Perdeyi odanızda fotoğraf üzerinde görün."
                  onClick={() => setMode(AppMode.VISUALIZER)}
                  colorClass="bg-purple-100 text-purple-600"
                />
                <MenuItem 
                  icon={Palette} 
                  label="Renk & Stil Uzmanı" 
                  desc="Odanıza en uygun renk ve kumaşları bulun."
                  onClick={() => setMode(AppMode.STYLE_MATCHER)}
                  colorClass="bg-pink-100 text-pink-600"
                />
                <MenuItem 
                  icon={Sparkles} 
                  label="Leke & Bakım" 
                  desc="Leke çıkarma ve temizlik tavsiyeleri."
                  onClick={() => setMode(AppMode.CARE_GUIDE)}
                  colorClass="bg-teal-100 text-teal-600"
                />
                <MenuItem 
                  icon={CircleDollarSign} 
                  label="Fiyat & Teklif" 
                  desc="Hızlıca fiyat hesaplayın ve teklif alın."
                  onClick={() => setMode(AppMode.PROPOSAL)}
                  colorClass="bg-green-100 text-green-600"
                />
                <MenuItem 
                  icon={NotebookPen} 
                  label="Ölçü Defteri" 
                  desc="Pencere ölçülerinizi kaydedin."
                  onClick={() => setMode(AppMode.NOTEBOOK)}
                  colorClass="bg-orange-100 text-orange-600"
                />
                <MenuItem 
                  icon={ImageIcon} 
                  label="İlham Atölyesi" 
                  desc="Hayalinizdeki perdeyi tasarlayın."
                  onClick={() => setMode(AppMode.INSPIRATION)}
                  colorClass="bg-indigo-100 text-indigo-600"
                />
              </div>

              {/* Quick Links Footer */}
              <div className="mt-6 pt-6 border-t border-stone-200 grid grid-cols-2 gap-4">
                 <a href="tel:05423359344" className="flex flex-col items-center gap-2 p-3 bg-stone-100 rounded-xl hover:bg-stone-200 transition-colors text-stone-600">
                    <Phone size={20} />
                    <span className="text-xs font-bold">Hemen Ara</span>
                 </a>
                 <a href="https://www.instagram.com/bagdatperde" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-3 bg-stone-100 rounded-xl hover:bg-stone-200 transition-colors text-stone-600">
                    <Instagram size={20} />
                    <span className="text-xs font-bold">Instagram</span>
                 </a>
              </div>
            </div>
          )}

          {/* OTHER MODES */}
          {mode !== AppMode.HOME && (
            <div className="h-full w-full animate-in slide-in-from-right duration-300">
               {mode === AppMode.CHAT && <ChatInterface />}
               {mode === AppMode.INSPIRATION && <InspirationGen />}
               {mode === AppMode.VISUALIZER && <RoomVisualizer />}
               {mode === AppMode.CALCULATOR && <Calculator />}
               {mode === AppMode.NOTEBOOK && <Notebook />}
               {mode === AppMode.PROPOSAL && <ProposalBuilder />}
               {mode === AppMode.STYLE_MATCHER && <StyleMatcher />}
               {mode === AppMode.CARE_GUIDE && <CareGuide />}
            </div>
          )}

        </div>
      </div>

      {/* Launcher Button */}
      <button 
        onClick={toggleOpen}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95
          ${isOpen ? 'bg-stone-800 rotate-90' : 'bg-amber-600 hover:bg-amber-700 -rotate-0'}
        `}
      >
        {isOpen ? <X size={32} className="text-white" /> : <Bot size={32} className="text-white" />}
        
        {/* Notification Badge (Optional visual cue) */}
        {!isOpen && (
          <span className="absolute top-0 right-0 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
          </span>
        )}
      </button>

    </div>
  );
}

export default App;