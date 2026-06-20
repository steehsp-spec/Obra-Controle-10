import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToqStore, Mensagem } from '@/store/useToqStore';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Send, MoreVertical, Plus, Mic, Image, Camera, Video, FileText, AlertTriangle, CheckSquare } from 'lucide-react';
import { BottomSheet } from '@/components/BottomSheet';

export default function ChatToq() {
  const { conversaId } = useParams();
  const navigate = useNavigate();
  const { conversas, sendMessage } = useToqStore();
  const [mensagem, setMensagem] = useState('');
  const [isActionsOpen, setActionsOpen] = useState(false);
  const [modal, setModal] = useState<'pendencia' | 'urgencia' | null>(null);
  const [desc, setDesc] = useState('');
  
  const conversa = conversas.find(c => c.id === conversaId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [conversa?.mensagens]);

  if (!conversa) {
    return <div className="p-5 text-center">Conversa não encontrada.</div>;
  }

  const handleEnviar = (texto: string, tipo: Mensagem['tipo'] = 'texto', metadata?: any) => {
    if (texto.trim()) {
      sendMessage(conversa.id, texto, tipo, metadata);
      setMensagem('');
      setActionsOpen(false);
    }
  };

  const createPendencia = () => {
      if(!desc) return;
      const id = crypto.randomUUID();
      handleEnviar(`Pendência: ${desc}`, 'pendencia', { linkedPendenciaId: id });
      useObraStore.getState().addPendencia(conversa.obraId || '1', {
          id,
          obraId: conversa.obraId || '1',
          texto: desc,
          status: 'Pendente',
          dataCriacao: new Date().toISOString(),
          criadoPor: 'current_user_id',
          lembreteAtivo: false,
          avisarTodos: false
      });
      setDesc('');
      setModal(null);
  };
  
  const createUrgencia = () => {
      if(!desc) return;
      const id = crypto.randomUUID();
      handleEnviar(`Urgência: ${desc}`, 'urgencia', { linkedUrgenciaId: id });
      useObraStore.getState().addUrgencia(conversa.obraId || '1', {
          id,
          obraId: conversa.obraId || '1',
          texto: desc,
          dataCriacao: new Date().toISOString(),
          criadoPor: 'current_user_id'
      });
      setDesc('');
      setModal(null);
  };

  const actions = [
      { icon: Camera, label: 'Tirar foto', onClick: () => handleEnviar('Foto enviada', 'foto') },
      { icon: Video, label: 'Gravar vídeo', onClick: () => handleEnviar('Vídeo enviado', 'video') },
      { icon: Image, label: 'Galeria', onClick: () => handleEnviar('Imagem da galeria enviada', 'foto') },
      { icon: Video, label: 'Vídeos', onClick: () => handleEnviar('Vídeo da galeria enviado', 'video') },
      { icon: FileText, label: 'Documento', onClick: () => handleEnviar('Documento enviado', 'arquivo') },
      { icon: AlertTriangle, label: 'Urgência', onClick: () => { setModal('urgencia'); setActionsOpen(false); } },
      { icon: CheckSquare, label: 'Pendência', onClick: () => { setModal('pendencia'); setActionsOpen(false); } },
  ];

  return (
    <div className="flex flex-col h-screen bg-[#F5F6FA]">
      {/* Header */}
      <header className="bg-white p-4 flex items-center justify-between border-b border-gray-200 z-10">
        <div className="flex items-center gap-3">
            <button onClick={() => navigate('/toq')}><ArrowLeft /></button>
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                {conversa.titulo.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">{conversa.titulo}</h2>
              <p className="text-xs text-gray-500">{(conversa.members || []).length} participantes</p>
            </div>
        </div>
        <button><MoreVertical /></button>
      </header>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {Array.isArray(conversa.mensagens) && conversa.mensagens.map((msg) => (
          <div key={msg.id} className={`flex ${msg.senderId === 'current_user_id' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-2xl max-w-[80%] shadow-sm ${msg.senderId === 'current_user_id' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white rounded-bl-none'}`}>
              <p className="text-sm">{msg.texto}</p>
              <span className={`text-[10px] block text-right mt-1 opacity-70`}>
                {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <footer className="p-3 flex items-center gap-2 bg-white border-t border-gray-200 z-10">
        <button onClick={() => setActionsOpen(true)} className="text-blue-600 p-2 rounded-full hover:bg-blue-50"><Plus size={20}/></button>
        <input 
          type="text" 
          value={mensagem} 
          onChange={(e) => setMensagem(e.target.value)}
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none" 
          placeholder="Digite a mensagem..."
        />
        {mensagem.trim() ? (
          <button onClick={() => handleEnviar(mensagem)} className="text-blue-600 p-2 rounded-full hover:bg-blue-50">
              <Send size={20}/>
          </button>
        ) : (
          <button className="text-gray-500 p-2 rounded-full hover:bg-gray-100"><Mic size={20}/></button>
        )}
      </footer>

      <BottomSheet isOpen={isActionsOpen} onClose={() => setActionsOpen(false)}>
        <div className="p-6">
            <div className="grid grid-cols-3 gap-6">
                {actions.map((act, i) => (
                    <button key={i} onClick={act.onClick} className="flex flex-col items-center gap-2">
                        <div className="bg-blue-50 p-4 rounded-2xl"><act.icon size={24} className="text-blue-600"/></div>
                        <span className="text-xs font-medium text-gray-700">{act.label}</span>
                    </button>
                ))}
            </div>
        </div>
      </BottomSheet>

      {/* Pendencia Modal */}
      <BottomSheet isOpen={modal === 'pendencia'} onClose={() => setModal(null)}>
        <div className="p-4">
            <h2 className="font-bold text-lg mb-4">Adicionar pendência</h2>
            <input type="text" placeholder="Descrição" className="w-full p-2 border rounded mb-4" value={desc} onChange={e => setDesc(e.target.value)} />
            <button onClick={createPendencia} className="w-full p-2 bg-blue-600 text-white rounded">Confirmar</button>
        </div>
      </BottomSheet>
      
      {/* Urgencia Modal */}
      <BottomSheet isOpen={modal === 'urgencia'} onClose={() => setModal(null)}>
        <div className="p-4">
            <h2 className="font-bold text-lg mb-4">Adicionar urgência</h2>
            <input type="text" placeholder="Descrição" className="w-full p-2 border rounded mb-4" value={desc} onChange={e => setDesc(e.target.value)} />
            <button onClick={createUrgencia} className="w-full p-2 bg-blue-600 text-white rounded">Confirmar</button>
        </div>
      </BottomSheet>
    </div>
  );
}
