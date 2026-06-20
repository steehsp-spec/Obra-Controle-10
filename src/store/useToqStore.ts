import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useObraStore } from '@/store/useObraStore';

export interface Mensagem {
  id: string;
  conversaId: string;
  senderId: string;
  texto: string;
  tipo: 'texto' | 'foto' | 'video' | 'arquivo' | 'urgencia' | 'pendencia';
  sentAt: string;
  metadata?: any;
}

export interface Conversa {
  id: string;
  tipo: 'individual' | 'grupo' | 'grupo_obra';
  titulo: string;
  obraId?: string;
  members: string[]; // Member IDs
  ultimaMensagem?: Mensagem;
  mensagens: Mensagem[];
  naoLidas: number;
}

interface ToqStore {
  conversas: Conversa[];
  activeFilter: 'Todas' | 'Mensagens' | 'Grupos';
  
  setActiveFilter: (filter: 'Todas' | 'Mensagens' | 'Grupos') => void;
  createDirectConversation: (memberId: string) => string;
  createGroupConversation: (titulo: string, memberIds: string[], obraId?: string) => string;
  ensureObraGroup: (obraId: string, nomeObra: string) => void;
  sendMessage: (conversaId: string, texto: string, tipo?: Mensagem['tipo'], metadata?: any) => void;
  deleteMessage: (conversaId: string, messageId: string) => void;
  transformMessageToPendencia: (conversaId: string, messageId: string, obraId: string) => void;
  transformMessageToUrgencia: (conversaId: string, messageId: string, obraId: string) => void;
  addAttachment: (conversaId: string, attachment: any) => void;
  getConversationById: (id: string) => Conversa | undefined;
  getMessagesByConversationId: (conversaId: string) => Mensagem[];
  findOrCreateConversa: (conversa: Conversa) => Conversa;
}

export const useToqStore = create<ToqStore>()(
  persist(
    (set, get) => ({
      conversas: [],
      activeFilter: 'Todas',
      
      setActiveFilter: (filter) => set({ activeFilter: filter }),
      
      findOrCreateConversa: (conversa) => {
          const existing = get().conversas.find(c => c.id === conversa.id);
          if (existing) return existing;
          set(state => ({ conversas: [...state.conversas, conversa] }));
          return conversa;
      },
      
      createDirectConversation: (memberId) => {
        const id = crypto.randomUUID();
        const equipe = useObraStore.getState().equipe;
        const membro = equipe.find(m => m.id === memberId);
        if (!membro) return '';

        const nova: Conversa = {
            id,
            tipo: 'individual',
            titulo: membro.email,
            members: ['current_user_id', memberId],
            mensagens: [],
            naoLidas: 0
        };
        set(state => ({ conversas: [...(state.conversas || []), nova] }));
        return id;
      },

      createGroupConversation: (titulo, memberIds, obraId) => {
        const id = crypto.randomUUID();
        const nova: Conversa = {
            id,
            tipo: obraId ? 'grupo_obra' : 'grupo',
            titulo: titulo,
            obraId: obraId,
            members: ['current_user_id', ...memberIds],
            mensagens: [],
            naoLidas: 0
        };
        set(state => ({ conversas: [...(state.conversas || []), nova] }));
        return id;
      },
      
      ensureObraGroup: (obraId, nomeObra) => {
        const existing = get().conversas.find(c => c.obraId === obraId && c.tipo === 'grupo_obra');
        if (existing) return;
        
        const nova: Conversa = {
            id: crypto.randomUUID(),
            tipo: 'grupo_obra',
            titulo: nomeObra,
            obraId: obraId,
            members: useObraStore.getState().equipe.filter(m => m.funcao === 'Administrador').map(m => m.id),
            mensagens: [],
            naoLidas: 0
        };
        set(state => ({ conversas: [...(state.conversas || []), nova] }));
      },

      sendMessage: (conversaId, texto, tipo = 'texto', metadata) => {
        const mensagem: Mensagem = {
            id: crypto.randomUUID(),
            conversaId,
            senderId: 'current_user_id',
            texto,
            tipo,
            sentAt: new Date().toISOString(),
            metadata
        };
        set(state => ({
            conversas: (state.conversas || []).map(c => 
              c.id === conversaId ? { ...c, mensagens: [...(c.mensagens || []), mensagem], ultimaMensagem: mensagem } : c
            )
        }));
      },

      deleteMessage: (conversaId, messageId) => set(state => ({
          conversas: (state.conversas || []).map(c => 
            c.id === conversaId ? { ...c, mensagens: (c.mensagens || []).filter(m => m.id !== messageId) } : c
          )
      })),

      transformMessageToPendencia: (conversaId, messageId, obraId) => {
          const conversa = get().conversas.find(c => c.id === conversaId);
          const mensagem = (conversa?.mensagens || []).find(m => m.id === messageId);
          if (mensagem) {
            useObraStore.getState().addPendencia(obraId, {
                id: crypto.randomUUID(),
                obraId,
                texto: mensagem.texto,
                status: 'Pendente',
                dataCriacao: new Date().toISOString(),
                criadoPor: 'current_user_id',
                lembreteAtivo: false,
                avisarTodos: false
            });
          }
      },
      transformMessageToUrgencia: (conversaId, messageId, obraId) => {
          const conversa = get().conversas.find(c => c.id === conversaId);
          const mensagem = (conversa?.mensagens || []).find(m => m.id === messageId);
          if (mensagem) {
            useObraStore.getState().addUrgencia(obraId, {
                id: crypto.randomUUID(),
                obraId,
                texto: mensagem.texto,
                dataCriacao: new Date().toISOString(),
                criadoPor: 'current_user_id'
            });
          }
      },

      addAttachment: (conversaId, attachment) => {/* ... */},
      getConversationById: (id) => (get().conversas || []).find(c => c.id === id),
      getMessagesByConversationId: (conversaId) => (get().conversas || []).find(c => c.id === conversaId)?.mensagens || []
    }),
    {
      name: 'toq-storage',
    }
  )
);
