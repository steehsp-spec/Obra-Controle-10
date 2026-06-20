import { ChevronDown, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function InicioHeader() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="bg-primary text-white p-6 pb-0 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/equipe/membro')} className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center font-bold text-lg">
          SM
        </button>
        <div className="relative">
          <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-1 text-sm font-medium bg-white/20 px-3 py-1.5 rounded-full">
            A&R Engenharias
            <ChevronDown size={16} />
          </button>
          {showDropdown && (
              <div className="absolute top-full right-0 mt-2 bg-white text-text-main p-2 rounded-lg shadow-lg z-10 w-48">
                  <button className="block w-full text-left p-2 hover:bg-gray-100 rounded">A&R Engenharias</button>
                  <button onClick={() => navigate('/empresas')} className="block w-full text-left p-2 hover:bg-gray-100 rounded">Gerenciar empresas</button>
              </div>
          )}
        </div>
      </div>

      <h2 className="text-2xl font-bold">Olá, <span className="font-bold">Stephanie</span></h2>

      <div className="bg-white/10 p-4 rounded-xl flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-white"/>
            <span>Seu teste gratuito termina em 7 dias</span>
        </div>
        <button onClick={() => navigate('/plano')} className="font-bold bg-white text-primary px-3 py-1.5 rounded-lg text-xs">
          Assinar plano
        </button>
      </div>
      
      <div className="border-t border-orange-400 mt-2"></div>
    </header>
  );
}
