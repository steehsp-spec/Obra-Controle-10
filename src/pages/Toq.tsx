import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Users, User } from 'lucide-react';
import { useToqStore } from '@/store/useToqStore';
import { useObraStore } from '@/store/useObraStore';
import { BottomSheet } from '@/components/BottomSheet';

export default function Toq() {
  const navigate = useNavigate();
  const { conversas, activeFilter, setActiveFilter, createDirectConversation, createGroupConversation } = useToqStore();
  const { equipe } = useObraStore();
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<'directMsg' | 'newGroup' | null>(null);
  
  const [nomeGrupo, setNomeGrupo] = useState('');
  const [membrosSelecionados, setMembrosSelecionados] = useState<string[]>([]);
  const [selectedObraId, setSelectedObraId] = useState<string>('');
  
  const { obras } = useObraStore();
  const membrosAtivos = equipe.filter(m => m.status === 'Ativo');
  
  const membrosFiltrados = selectedObraId 
    ? membrosAtivos.filter(m => m.obrasLiberadas.includes(selectedObraId))
    : membrosAtivos;

  const conversasFiltradas = Array.isArray(conversas) ? conversas.filter(c => {
    if (activeFilter === 'Todas') return true;
    if (activeFilter === 'Mensagens') return c.tipo === 'individual';
    if (activeFilter === 'Grupos') return c.tipo === 'grupo' || c.tipo === 'grupo_obra';
    return true;
  }) : [];

  const handleOpenModal = (action: 'directMsg' | 'newGroup') => {
    setMenuOpen(false);
    setModal(action);
  };

  const createDirect = (memberId: string) => {
    const id = createDirectConversation(memberId);
    setModal(null);
    if (id) navigate(`/toq/${id}`);
  };

  const createGroup = () => {
    if(!nomeGrupo || membrosSelecionados.length === 0) return;
    const id = createGroupConversation(nomeGrupo, membrosSelecionados, selectedObraId || undefined);
    setNomeGrupo('');
    setMembrosSelecionados([]);
    setSelectedObraId('');
    setModal(null);
    if (id) navigate(`/toq/${id}`);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-white p-4 pb-0">
        <h1 className="text-2xl font-bold mb-4">Conversas</h1>
        <div className="flex gap-2 mb-4">
          {(['Todas', 'Mensagens', 'Grupos'] as const).map(filter => (
            <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1 rounded-full text-sm ${activeFilter === filter ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
                {filter}
            </button>
          ))}
        </div>
        <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18}/>
            <input type="text" placeholder="Pesquisar..." className="w-full bg-gray-100 p-2 pl-10 rounded-lg text-sm" />
        </div>
      </header>

      <div className="flex-1 p-4 overflow-y-auto">
        {conversasFiltradas.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Users size={48} className="mb-4" />
                <p>Nenhuma mensagem ainda.</p>
                <p>Inicie uma conversa com a equipe.</p>
            </div>
        ) : (
            conversasFiltradas.map(conversa => (
                <div 
                    key={conversa.id}
                    onClick={() => navigate(`/toq/${conversa.id}`)}
                    className="bg-white p-4 rounded-xl mb-3 flex items-center gap-3 cursor-pointer"
                >
                    <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center font-bold">
                        {conversa.titulo.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <p className="font-bold">{conversa.titulo}</p>
                        <p className="text-sm text-gray-500">
                            {conversa.ultimaMensagem?.texto || 'Nenhuma mensagem'}
                        </p>
                    </div>
                </div>
            ))
        )}
      </div>

      <button 
        className="fixed bottom-20 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg"
        onClick={() => setMenuOpen(true)}
      >
        <Plus size={24} />
      </button>

      {/* Main Menu Sheet */}
      <BottomSheet isOpen={isMenuOpen} onClose={() => setMenuOpen(false)}>
        <div className="p-4">
            <h2 className="font-bold text-lg mb-4">Novo</h2>
            <div className="grid grid-cols-1 gap-2">
                <button onClick={() => handleOpenModal('directMsg')} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl text-blue-600">
                    <User /> Mensagem individual
                </button>
                <button onClick={() => handleOpenModal('newGroup')} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl text-blue-600">
                    <Users /> Novo grupo
                </button>
                <button onClick={() => navigate('/equipe/convidar')} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl text-blue-600">
                    <Plus /> Adicionar membro
                </button>
            </div>
        </div>
      </BottomSheet>

      {/* Direct Message Modal */}
      <BottomSheet isOpen={modal === 'directMsg'} onClose={() => setModal(null)}>
        <div className="p-4">
            <h2 className="font-bold text-lg mb-4">Nova mensagem</h2>
            {(!membrosAtivos || membrosAtivos.length === 0) ? (
                <div className="text-center p-4">
                    <p className="mb-4">Nenhum membro ativo cadastrado</p>
                </div>
            ) : (
                membrosAtivos.map(m => (
                    <button key={m.id} className="w-full p-3 border-b text-left" onClick={() => createDirect(m.id)}>
                        {m.email}
                    </button>
                ))
            )}
        </div>
      </BottomSheet>

      {/* New Group Modal */}
      <BottomSheet isOpen={modal === 'newGroup'} onClose={() => setModal(null)}>
        <div className="p-4">
            <h2 className="font-bold text-lg mb-4">Novo grupo</h2>
            <input type="text" placeholder="Nome do grupo" className="w-full p-2 border rounded mb-4" value={nomeGrupo} onChange={e => setNomeGrupo(e.target.value)} />
            
            <select className="w-full p-2 border rounded mb-4" value={selectedObraId} onChange={e => { setSelectedObraId(e.target.value); setMembrosSelecionados([]); }}>
                <option value="">Grupo Geral</option>
                {obras.map(o => <option key={o.id} value={o.id}>{o.nome}</option>)}
            </select>

            <div className="mb-4">
                {membrosFiltrados.map(m => (
                    <div key={m.id} className="flex items-center gap-2 p-2 border-b" onClick={() => setMembrosSelecionados(prev => prev.includes(m.id) ? prev.filter(id => id !== m.id) : [...prev, m.id])}>
                        <div className={`w-5 h-5 border rounded ${membrosSelecionados.includes(m.id) ? 'bg-blue-600' : ''}`} />
                        {m.email}
                    </div>
                ))}
            </div>
            <button onClick={createGroup} className="w-full p-2 bg-blue-600 text-white rounded">Criar grupo</button>
        </div>
      </BottomSheet>
    </div>
  );
}
