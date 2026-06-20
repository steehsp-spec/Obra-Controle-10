import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MinhaEquipe() {
  const navigate = useNavigate();
  const { equipe, empresas } = useObraStore();
  const empresaAtiva = empresas.find(e => e.isAtiva);
  const equipeAtiva = empresaAtiva ? equipe.filter(m => m.empresaId === empresaAtiva.id) : [];

  return (
    <div className="min-h-screen bg-surface pb-6">
      <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
        <h1 className="text-xl font-bold">Minha equipe</h1>
      </header>

      <div className="p-4 space-y-4">
        {equipeAtiva.map(membro => (
          <div key={membro.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                {membro.email[0].toUpperCase()}
            </div>
            <div className="flex-1">
                <h3 className="font-bold text-sm">{membro.email}</h3>
                <p className="text-xs text-gray-500">{membro.funcao} • {membro.status}</p>
                <p className="text-xs text-gray-400">Obras: {membro.obrasLiberadas.length}</p>
            </div>
          </div>
        ))}
        
        <button onClick={() => navigate('/equipe/convidar')} className="w-full flex items-center justify-center gap-2 p-4 bg-blue-50 text-blue-600 rounded-xl border border-blue-100 font-bold">
            <Plus className="w-5 h-5"/> Enviar novo convite
        </button>
      </div>
    </div>
  );
}
