import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Pendencias() {
  const navigate = useNavigate();
  const { obras, pendenciasPorObra, togglePendenciaStatus } = useObraStore();
  
  const allPendencias = Object.entries(pendenciasPorObra).flatMap(([obraId, pendencias]) => 
     pendencias.map(p => ({ ...p, obraNome: obras.find(o => o.id === obraId)?.nome || 'Sem obra' }))
  ).filter(p => p.status === 'Pendente');

  return (
    <div className="min-h-screen bg-surface pb-6">
      <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
        <h1 className="text-xl font-bold">Pendências Gerais</h1>
      </header>

      <div className="p-4 space-y-4">
        {allPendencias.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
                Nenhuma pendência encontrada.
            </div>
        ) : (
            allPendencias.map(p => (
                <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start gap-3">
                    <button onClick={() => togglePendenciaStatus(p.obraId, p.id)} className="mt-1">
                        {p.status === 'Concluído' ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <Circle className="w-6 h-6 text-gray-300" />}
                    </button>
                    <div className="flex-1" onClick={() => navigate(`/obras/${p.obraId}`)}>
                        <h3 className="font-bold text-sm">{p.texto}</h3>
                        <p className="text-xs text-gray-500">{p.obraNome} • {p.criadoPor}</p>
                        {p.dataTarefa && <p className="text-xs text-blue-500 mt-1">Data: {new Date(p.dataTarefa).toLocaleDateString()}</p>}
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
}
