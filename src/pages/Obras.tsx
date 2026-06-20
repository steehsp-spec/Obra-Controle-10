import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Building, ChevronRight } from 'lucide-react';
import { useObraStore } from '@/store/useObraStore';
import { Header } from '@/components/Header';

export default function Obras() {
  const navigate = useNavigate();
  const { obras, calcularProgressoObra } = useObraStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('Todas');

  const filteredObras = obras.filter((obra) => {
    const matchesSearch = obra.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const progresso = calcularProgressoObra(obra.id);
    
    let matchesFilter = true;
    if (filter === 'Todas') matchesFilter = obra.status !== 'Arquivada';
    else if (filter === 'Em andamento') matchesFilter = obra.status !== 'Arquivada' && progresso < 100;
    else if (filter === 'Concluídas') matchesFilter = obra.status !== 'Arquivada' && progresso === 100;
    else if (filter === 'Arquivadas') matchesFilter = obra.status === 'Arquivada';

    return matchesSearch && matchesFilter;
  });

  const obraCount = filteredObras.length;

  return (
    <div className="pb-24 bg-surface min-h-screen">
      <div className="bg-white p-6 pb-2">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-text-main">Obras</h1>
            <p className="text-sm text-text-secondary">Gerencie e acompanhe suas obras</p>
          </div>
          <button 
            onClick={() => navigate('/obras/adicionar')}
            className="bg-action text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1 shadow-md"
          >
            <Plus size={16} /> Nova obra
          </button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-text-secondary" size={18} />
          <input
            type="text"
            placeholder="Buscar obra"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-action"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {['Todas', 'Em andamento', 'Concluídas', 'Arquivadas'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                filter === f ? 'bg-action text-white' : 'bg-gray-100 text-text-secondary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="text-sm text-text-secondary mt-2 font-medium">
          {obraCount} {obraCount === 1 ? 'obra encontrada' : 'obras encontradas'}
        </p>
      </div>

      <div className="p-4 space-y-4">
        {filteredObras.length > 0 ? (
          filteredObras.map((obra) => (
            <button
              key={obra.id}
              onClick={() => navigate(`/obras/${obra.id}`)}
              className="w-full bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-text-secondary">
                <Building size={24} />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-bold text-text-main">{obra.nome}</h4>
                <p className="text-xs text-text-secondary">{obra.endereco}</p>
                <div className="flex items-center gap-2 mt-2">
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-action" style={{ width: `${useObraStore.getState().calcularProgressoObra(obra.id)}%` }}></div>
                    </div>
                    <span className="text-xs font-bold text-text-main">{useObraStore.getState().calcularProgressoObra(obra.id)}%</span>
                </div>
              </div>
              <ChevronRight className="text-text-secondary" />
            </button>
          ))
        ) : (
          <div className="text-center py-10">
            <Building size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-text-main">Nenhuma obra encontrada</h3>
            <p className="text-sm text-text-secondary mt-1">Cadastre uma nova obra ou altere os filtros.</p>
            <button 
                onClick={() => navigate('/obras/adicionar')}
                className="mt-4 bg-action text-white px-6 py-2 rounded-xl text-sm font-semibold"
            >
                Adicionar obra
            </button>
          </div>
        )}
      </div>

      <button 
        onClick={() => navigate('/obras/adicionar')}
        className="fixed bottom-20 right-6 bg-action text-white p-4 rounded-full shadow-lg"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}
