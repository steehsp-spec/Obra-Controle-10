import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Edit2, Trash2, RotateCcw } from 'lucide-react';
import { useObraStore, APOIO_TEMPLATE } from '@/store/useObraStore';
import { ApoioItem } from '@/store/useObraStore';

export default function ApoioEtapa() {
    const navigate = useNavigate();
    const { obraId, etapa } = useParams<{ obraId: string; etapa: string }>();
    const { obras, toggleApoioItem, apoioPorObra, resetarEtapaApoio, addItem, editItem, deleteItem } = useObraStore();
    const obra = obras.find(o => o.id === obraId);
    const [modal, setModal] = useState<{ isOpen: boolean, type: 'add' | 'edit' | 'delete' | 'reset', item?: ApoioItem, value: string }>({ isOpen: false, type: 'add', value: '' });
    
    if (!obra) return <div>Obra não encontrada</div>;

    const etapaData = (apoioPorObra[obra.id] || []).find(e => e.id === etapa);
    
    if (!etapaData) return <div>Etapa não encontrada</div>;

    const items = etapaData.subitens;
    const total = items.length;
    const concluido = items.filter(i => i.concluido).length;

    const backToApoio = () => navigate(`/obras/${obraId}?tab=apoio`);

    const handleModalSubmit = () => {
        if (modal.type === 'add' && modal.value) {
            addItem(obra.id, etapaData.id, { id: `${etapaData.id}-${Date.now()}`, titulo: modal.value, concluido: false });
        } else if (modal.type === 'edit' && modal.item && modal.value) {
            editItem(obra.id, etapaData.id, modal.item.id, modal.value);
        } else if (modal.type === 'delete' && modal.item) {
            deleteItem(obra.id, etapaData.id, modal.item.id);
        } else if (modal.type === 'reset') {
            resetarEtapaApoio(obra.id, etapaData.id);
        }
        setModal({ isOpen: false, type: 'add', value: '' });
    };

    return (
        <div className="min-h-screen bg-white pb-6">
            <div className="p-4 flex items-center gap-4 border-b">
                <button onClick={backToApoio}><ArrowLeft /></button>
                <div className="flex flex-col flex-grow">
                    <span className="text-xs text-text-secondary">{obra?.nome}</span>
                    <h1 className="text-xl font-bold">{etapaData?.titulo}</h1>
                </div>
                <button onClick={() => setModal({ isOpen: true, type: 'reset', value: '' })} className="text-gray-500"><RotateCcw size={20}/></button>
            </div>
            <div className="p-4">
                <p className="text-sm text-text-secondary mb-6">{concluido} de {total} itens finalizados</p>
                <div className="space-y-4">
                    {items.map(item => {
                        return (
                            <div key={item.id} className="flex items-center gap-3 py-2">
                                <button 
                                    onClick={() => toggleApoioItem(obra.id, etapaData?.id || '', item.id)}
                                    className={`w-6 h-6 rounded border-2 flex items-center justify-center ${item.concluido ? 'bg-action border-action' : 'border-gray-300'}`}
                                >
                                    {item.concluido && <Check size={16} className="text-white"/>}
                                </button>
                                <span className={item.concluido ? 'line-through text-gray-400' : ''}>{item.titulo}</span>
                                <button onClick={() => setModal({ isOpen: true, type: 'edit', item, value: item.titulo })} className="ml-auto text-xs text-text-secondary"><Edit2 size={16}/></button>
                                <button onClick={() => setModal({ isOpen: true, type: 'delete', item, value: '' })} className="text-red-500 text-xs"><Trash2 size={16}/></button>
                            </div>
                        );
                    })}
                </div>
                <button onClick={() => setModal({ isOpen: true, type: 'add', value: '' })} className="bg-action text-white p-2 rounded block w-full mt-4">Adicionar item</button>
            </div>
            
            {modal.isOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
                        <h2 className="text-lg font-bold mb-4">{modal.type === 'add' ? 'Adicionar item' : modal.type === 'edit' ? 'Editar item' : modal.type === 'reset' ? 'Restaurar checklist padrão?' : 'Confirmar exclusão'}</h2>
                        {modal.type !== 'delete' && modal.type !== 'reset' && <input type="text" value={modal.value} onChange={e => setModal({ ...modal, value: e.target.value })} className="w-full border p-2 mb-4 rounded" placeholder="Digite o nome do item" />}
                        {modal.type === 'delete' && <p className="mb-4">Deseja excluir este item?</p>}
                        {modal.type === 'reset' && <p className="mb-4">Isso vai substituir os itens desta etapa pelos itens padrão. As alterações manuais desta etapa serão apagadas.</p>}
                        <div className="flex gap-2 justify-end">
                            <button onClick={() => setModal({ ...modal, isOpen: false })} className="px-4 py-2 text-gray-500">Cancelar</button>
                            <button onClick={handleModalSubmit} className="px-4 py-2 bg-action text-white rounded">{modal.type === 'delete' ? 'Excluir' : modal.type === 'reset' ? 'Restaurar' : 'Salvar'}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
