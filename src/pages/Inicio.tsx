import { InicioHeader } from '@/components/InicioHeader';
import { PlusCircle, AlertTriangle, CheckSquare, Image as ImageIcon, EyeOff, Building, UserPlus, Eye, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';

export default function Inicio() {
    const navigate = useNavigate();
    const { obras, pendenciasPorObra, equipe } = useObraStore();
    const [showDetails, setShowDetails] = useState(true);
    const activeObras = obras.filter(o => o.status !== 'Arquivada');
    const obraCount = activeObras.length;
    const allPendencias = Object.values(pendenciasPorObra).flat();
    const pendentesCount = allPendencias.filter(p => p.status === 'Pendente').length;
    const concluidasCount = allPendencias.filter(p => p.status === 'Concluído').length;

    const toggleDetails = () => setShowDetails(!showDetails);

    const shortcuts = [
        {icon: PlusCircle, label: 'Adicionar obra', path: '/obras/adicionar'},
        {icon: AlertTriangle, label: 'Adicionar urgência', path: '/urgencias/adicionar'},
        {icon: CheckSquare, label: 'Adicionar tarefa', path: '/tarefas/adicionar'},
        {icon: ImageIcon, label: 'Minha Galeria', path: '/galeria'},
    ];

  return (
    <div className="pb-20 bg-surface min-h-screen">
      <InicioHeader />
      
      <div className="p-4 space-y-6">
        {/* Shortcuts */}
        <div className="grid grid-cols-4 gap-2">
            {shortcuts.map(item => (
                <button key={item.label} onClick={() => navigate(item.path)} className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-action-light flex items-center justify-center text-action">
                        <item.icon size={24} />
                    </div>
                    <span className="text-[10px] text-center text-text-main font-semibold">{item.label}</span>
                </button>
            ))}
        </div>

        {/* Visão Geral */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Visão geral</h3>
            <button onClick={toggleDetails} className="flex items-center gap-1 text-action text-sm font-semibold">
                {showDetails ? <EyeOff size={16}/> : <Eye size={16}/>}
                {showDetails ? 'Ocultar detalhes' : 'Mostrar detalhes'}
            </button>
          </div>
          <div className="space-y-4">
            <button onClick={() => navigate('/urgencias')} className="w-full text-left bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={20} className="text-action"/>
                    <h4 className="font-bold text-sm">0 urgências</h4>
                </div>
                {showDetails && (
                    <div className="flex justify-between text-xs text-text-secondary">
                        <span>1 concluídas</span>
                        <span>0 em andamento</span>
                        <span>0 pendentes</span>
                    </div>
                )}
            </button>
            <button onClick={() => {
                if (activeObras.length === 1) {
                    navigate(`/obras/${activeObras[0].id}`);
                } else {
                    navigate('/obras');
                }
            }} className="w-full text-left bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                    <CheckSquare size={20} className="text-action"/>
                    <h4 className="font-bold text-sm">{pendentesCount} Pendências</h4>
                </div>
                {showDetails && (
                    <div className="flex justify-between text-xs text-text-secondary">
                        <span>{concluidasCount} concluídas</span>
                        <span>{pendentesCount} pendentes</span>
                    </div>
                )}
            </button>
          </div>
        </section>

        {/* Minhas Obras */}
        <section>
            <h3 className="text-lg font-bold mb-1">Minha obras</h3>
            <p className="text-sm text-text-secondary mb-3">{obraCount} {obraCount === 1 ? 'de 1 obra' : `de ${obraCount} obras`} simultâneas</p>
            {activeObras.slice(0, 3).map((obra) => (
                <button key={obra.id} onClick={() => navigate(`/obras/${obra.id}`)} className="w-full bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-text-secondary">
                        <Building size={20}/>
                    </div>
                    <div className="flex-1 text-left">
                        <span className="font-bold text-sm text-text-main">{obra.nome}</span>
                        {obra.cidade && <p className="text-xs text-text-secondary">{obra.cidade} - {obra.estado}</p>}
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-action" style={{ width: `${useObraStore.getState().calcularProgressoObra(obra.id)}%` }}></div>
                            </div>
                            <span className="text-xs font-bold text-text-main">{useObraStore.getState().calcularProgressoObra(obra.id)}%</span>
                        </div>
                    </div>
                </button>
            ))}
        </section>

        {/* Minha equipe */}
        <section>
            <h3 onClick={() => navigate('/equipe')} className="text-lg font-bold mb-3 cursor-pointer">Minha equipe</h3>
            <div className="flex items-center gap-2">
                <button onClick={() => navigate('/equipe/convidar')} className="w-10 h-10 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <PlusCircle size={20}/>
                </button>
                {equipe.map(membro => (
                    <div key={membro.id} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${membro.status === 'Ativo' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                        {membro.email[0].toUpperCase()}
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
