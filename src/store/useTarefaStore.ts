import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Tarefa {
  id: string;
  texto: string;
  status: 'Pendente' | 'Concluído';
  dataCriacao: string;
  dataTarefa?: string;
  dataLembrete?: string;
  lembreteAtivo: boolean;
}

interface TarefaStore {
  tarefas: Tarefa[];
  addTarefa: (tarefa: Tarefa) => void;
  editTarefa: (tarefa: Tarefa) => void;
  deleteTarefa: (tarefaId: string) => void;
  toggleTarefaStatus: (tarefaId: string) => void;
}

export const useTarefaStore = create<TarefaStore>()(
  persist(
    (set) => ({
      tarefas: [],
      addTarefa: (tarefa) => set((state) => ({ tarefas: [...state.tarefas, tarefa] })),
      editTarefa: (tarefa) => set((state) => ({
        tarefas: state.tarefas.map(t => t.id === tarefa.id ? tarefa : t)
      })),
      deleteTarefa: (tarefaId) => set((state) => ({
        tarefas: state.tarefas.filter(t => t.id !== tarefaId)
      })),
      toggleTarefaStatus: (tarefaId) => set((state) => ({
        tarefas: state.tarefas.map(t => 
          t.id === tarefaId ? { ...t, status: t.status === 'Pendente' ? 'Concluído' : 'Pendente' } : t
        )
      })),
    }),
    {
      name: 'tarefas-storage-v2',
    }
  )
);
