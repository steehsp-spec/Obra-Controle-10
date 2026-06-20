import { useState, useMemo } from 'react';
import { useTarefaStore, Tarefa } from '@/store/useTarefaStore';
import { useToqStore } from '@/store/useToqStore';
import { Plus, Bell, AlertCircle, Trash2, Check, Mic, Calendar, MessageSquare } from 'lucide-react';
import { BottomSheet } from '@/components/BottomSheet';
import { Modal } from '@/components/Modal';
import { useNavigate } from 'react-router-dom';

export default function Tarefas() {
  const { tarefas, addTarefa, toggleTarefaStatus, editTarefa, deleteTarefa } = useTarefaStore();
  const { findOrCreateConversa } = useToqStore();
  const navigate = useNavigate();
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [editingTarefa, setEditingTarefa] = useState<Tarefa | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Tarefa | null>(null);
  
  const [texto, setTexto] = useState('');
  const [ativarLembrete, setAtivarLembrete] = useState(false);
  const [dataTarefa, setDataTarefa] = useState('');
  const [dataLembrete, setDataLembrete] = useState('');

  const tarefasAgrupadas = useMemo(() => {
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const ontem = new Date(hoje); ontem.setDate(hoje.getDate() - 1);
    const inicioSemana = new Date(hoje); inicioSemana.setDate(hoje.getDate() - hoje.getDay());

    const grupo: Record<string, Tarefa[]> = { "Hoje": [], "Ontem": [], "Essa semana": [], "Mês passado": [] };

    (tarefas || []).forEach(t => {
        const dataReferencia = t.dataTarefa ? new Date(t.dataTarefa) : new Date(t.dataCriacao);
        if (dataReferencia >= hoje) grupo["Hoje"].push(t);
        else if (dataReferencia >= ontem) grupo["Ontem"].push(t);
        else if (dataReferencia >= inicioSemana) grupo["Essa semana"].push(t);
        else grupo["Mês passado"].push(t);
    });
    return grupo;
  }, [tarefas]);

  const totalConcluidas = (tarefas || []).filter(t => t.status === 'Concluído').length;

  const abrirConversa = (t: Tarefa) => {
    const conversa = findOrCreateConversa({
        id: crypto.randomUUID(),
        titulo: `Conversa: ${t.texto}`,
        obraId: 'Obra Geral',
        mensagens: [{ id: crypto.randomUUID(), sender: 'system', texto: "Conversa criada para acompanhamento deste item.", tipo: 'texto', sentAt: new Date().toISOString() }],
        naoLidas: 0,
        subitemId: t.id
    });
    navigate(`/toq/${conversa.id}`);
  };

  const handleSalvar = () => {
    if (editingTarefa) {
        editTarefa({ ...editingTarefa, texto: texto || editingTarefa.texto, lembreteAtivo: ativarLembrete, dataTarefa: dataTarefa || editingTarefa.dataTarefa || '', dataLembrete: dataLembrete || editingTarefa.dataLembrete || '' });
        setEditingTarefa(null);
    } else {
        addTarefa({ id: Date.now().toString(), texto, status: 'Pendente', dataCriacao: new Date().toISOString(), lembreteAtivo: ativarLembrete, dataTarefa, dataLembrete });
        setShowAddSheet(false);
    }
    setTexto(''); setAtivarLembrete(false); setDataTarefa(''); setDataLembrete('');
  };

  return (
    <div className="pb-20 bg-white min-h-screen p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-1">Minhas tarefas</h1>
      <p className="text-gray-500 mb-6">{totalConcluidas} de {(tarefas || []).length} itens finalizados</p>

      {tarefas && Object.entries(tarefasAgrupadas).map(([nome, lista]) => (
          (lista || []).length > 0 && (
            <div key={nome} className="mb-6">
                <h2 className="font-semibold text-gray-400 mb-3 text-sm">{nome}</h2>
                <div className="space-y-1">
                    {lista.map(t => (
                        <div key={t.id}
                             className="flex items-center gap-3 py-3 border-b border-gray-100 cursor-pointer">
                            <button onClick={(e) => { e.stopPropagation(); toggleTarefaStatus(t.id); }} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${t.status === 'Concluído' ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                                {t.status === 'Concluído' && <Check size={14} color="white" />}
                            </button>
                            <span onClick={() => { setEditingTarefa(t); setTexto(t.texto); setAtivarLembrete(t.lembreteAtivo); setDataTarefa(t.dataTarefa || ''); setDataLembrete(t.dataLembrete || ''); }} 
                                  className={`flex-1 ${t.status === 'Concluído' ? 'line-through text-gray-400' : 'text-gray-900'}`}>{t.texto}</span>
                            <button onClick={(e) => { e.stopPropagation(); abrirConversa(t); }} className="text-blue-600"><MessageSquare size={18} /></button>
                            {t.lembreteAtivo && <Bell size={18} className="text-gray-400" />}
                            {t.dataTarefa && new Date(t.dataTarefa) < new Date() && t.status !== 'Concluído' && <AlertCircle size={18} className="text-red-500" />}
                        </div>
                    ))}
                </div>
            </div>
          )
      ))}

      <button onClick={() => setShowAddSheet(true)} className="fixed bottom-20 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center z-30">
        <Plus size={24}/>
      </button>

      <BottomSheet 
        isOpen={showAddSheet || !!editingTarefa} 
        onClose={() => { setShowAddSheet(false); setEditingTarefa(null); }}
        title={editingTarefa ? "Editar tarefa" : "Adicionar pendência"}
      >
          <p className="text-gray-500 mb-4 text-sm">Organize o seu dia de forma rápida</p>
          <textarea 
            value={texto}
            onChange={e => setTexto(e.target.value.slice(0, 100))}
            placeholder="Digite ou fale a sua anotação"
            className="w-full p-3 border rounded-xl mb-1 h-32"
          />
          <div className="text-sm text-gray-400 mb-4 text-right">{texto.length}/100</div>
          
          <button className="flex items-center gap-2 text-blue-600 mb-6 font-semibold"><Mic size={18}/> Gravar áudio</button>

          <div className="flex items-center justify-between mb-6">
              <span className="font-semibold">Ativar lembrete</span>
              <input type="checkbox" checked={ativarLembrete} onChange={e => setAtivarLembrete(e.target.checked)} className="h-6 w-10" />
          </div>

          {ativarLembrete && (
            <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2">
                     <Calendar size={18} className="text-gray-400"/>
                     <input type="datetime-local" value={dataTarefa} onChange={e => setDataTarefa(e.target.value)} className="w-full p-2 border rounded-lg" />
                </div>
                <div className="flex items-center gap-2">
                    <Bell size={18} className="text-gray-400"/>
                     <input type="datetime-local" value={dataLembrete} onChange={e => setDataLembrete(e.target.value)} className="w-full p-2 border rounded-lg" />
                </div>
            </div>
          )}

          <button onClick={handleSalvar} disabled={!texto} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50">
              {editingTarefa ? "Salvar" : "Adicionar"}
          </button>
      </BottomSheet>

      <Modal 
        isOpen={!!deleteConfirm} 
        onClose={() => setDeleteConfirm(null)}
        title="Excluir tarefa?"
      >
          <p className="mb-6 text-gray-500">Essa ação não poderá ser desfeita.</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-3 rounded-xl border font-semibold">Cancelar</button>
            <button onClick={() => { deleteTarefa(deleteConfirm!.id); setDeleteConfirm(null); }} className="flex-1 py-3 rounded-xl bg-red-600 text-white font-semibold">Excluir</button>
          </div>
      </Modal>
    </div>
  );
}
