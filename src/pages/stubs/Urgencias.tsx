import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Filter, Plus, Clock, Loader2, CheckCircle2 } from 'lucide-react';

export default function Urgencias() {
  const navigate = useNavigate();
  const location = useLocation();
  const { urgenciasPorObra, obras } = useObraStore();
  
  const [activeTab, setActiveTab] = useState<'Todas' | 'Pendentes' | 'Em andamento' | 'Resolvidas'>((location.state as any)?.initialTab || 'Todas');

  const allUrgencias = Object.entries(urgenciasPorObra).flatMap(([obraId, urgencias]) => 
     urgencias.map(u => ({ ...u, obraNome: obras.find(o => o.id === obraId)?.nome || 'Sem obra' }))
  );

  const filteredUrgencias = allUrgencias.filter(u => {
      if (activeTab === 'Todas') return true;
      if (activeTab === 'Pendentes') return u.status === 'pendente';
      if (activeTab === 'Em andamento') return u.status === 'em_andamento';
      if (activeTab === 'Resolvidas') return u.status === 'resolvido';
      return true;
  });

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'pendente': return 'bg-pink-100'; // Darker background per requirement
          case 'em_andamento': return 'bg-blue-100';
          case 'resolvido': return 'bg-green-100';
          default: return 'bg-gray-100';
      }
  };

  const getTextColor = (status: string) => {
      switch(status) {
          case 'pendente': return 'text-red-600';
          case 'em_andamento': return 'text-blue-600';
          case 'resolvido': return 'text-green-600';
          default: return 'text-gray-600';
      }
  };

  const StatusIcon = ({ status }: { status: string }) => {
      if (status === 'pendente') return <Clock className="w-5 h-5"/>;
      if (status === 'em_andamento') return <Loader2 className="w-5 h-5 animate-spin"/>;
      if (status === 'resolvido') return <CheckCircle2 className="w-5 h-5"/>;
      return null;
  };

  const tabs = [
      { name: 'Pendentes', count: allUrgencias.filter(u => u.status === 'pendente').length },
      { name: 'Em andamento', count: allUrgencias.filter(u => u.status === 'em_andamento').length },
      { name: 'Resolvidas', count: allUrgencias.filter(u => u.status === 'resolvido').length },
      { name: 'Todas', count: allUrgencias.length },
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 bg-white p-4 flex items-center justify-between border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
        <h1 className="text-xl font-bold">Urgências</h1>
        <button><Filter className="w-6 h-6 text-gray-400"/></button>
      </header>

      <div className="sticky top-16 bg-white border-b border-gray-100 overflow-x-auto flex z-10">
        {tabs.map(tab => (
            <button key={tab.name} onClick={() => setActiveTab(tab.name as any)} className={`px-4 py-4 whitespace-nowrap text-sm font-medium border-b-2 ${activeTab === tab.name ? 'text-blue-600 border-blue-600' : 'text-gray-500 border-transparent'}`}>
                {tab.name} ({tab.count})
            </button>
        ))}
      </div>

      <div className="p-4 space-y-6">
        {filteredUrgencias.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
                <div className="text-6xl mb-4">📭</div>
                Nenhuma urgência {activeTab.toLowerCase()}.
            </div>
        ) : (
            filteredUrgencias.map(u => (
                <div key={u.id} className={`p-4 rounded-3xl ${getStatusColor(u.status)}`}>
                    <button onClick={() => navigate(`/urgencias/${u.id}`)} className="w-full bg-white p-6 rounded-2xl text-left">
                        <div className={`flex items-center gap-2 text-sm font-bold mb-3 ${getTextColor(u.status)}`}>
                            <StatusIcon status={u.status}/> {u.status === 'em_andamento' ? 'Em andamento' : u.status.charAt(0).toUpperCase() + u.status.slice(1)}
                        </div>
                        <h3 className="font-bold text-2xl mb-2">{u.titulo}</h3>
                        <p className="text-gray-400 text-lg mb-3">Obra: {u.obraNome}</p>
                        <p className="text-gray-700 text-base mb-6 leading-relaxed">{u.descricao}</p>
                        <div className="border-t border-gray-100 pt-4 text-gray-400 text-sm">
                            Criada em {new Date(u.criadoEm).toLocaleDateString()} às {new Date(u.criadoEm).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                    </button>
                </div>
            ))
        )}
      </div>

      <button onClick={() => navigate('/urgencias/adicionar')} className="fixed bottom-8 right-8 p-4 bg-blue-600 text-white rounded-full shadow-lg z-20">
        <Plus className="w-8 h-8"/>
      </button>
    </div>
  );
}