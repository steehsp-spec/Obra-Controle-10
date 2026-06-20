import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Info, Plus, Mic, X, Check, Bell, Users, Calendar, AlertTriangle, Trash2, MoreVertical } from 'lucide-react';
import { useObraStore, APOIO_TEMPLATE, sincronizarApoioDaObra } from '@/store/useObraStore';
import { BottomSheet } from '@/components/BottomSheet';
import { Modal } from '@/components/Modal';

export default function ObraDetalhes() {
  const navigate = useNavigate();
  const { obraId } = useParams<{ obraId: string }>();
  const [searchParams] = useSearchParams();
  const { obras, pendenciasPorObra, ambientesPorObra, apoioPorObra, documentosPorObra, initApoio, addPendencia, togglePendenciaStatus, deleteObra, calcularProgressoObra, arquivarObra, restaurarObra, addPasta, deletePasta, renamePasta, addDocumento, deleteDocumento, renameDocumento } = useObraStore();
  
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [actionMenu, setActionMenu] = useState<{ id: string, type: 'pasta' | 'arquivo', nome: string } | null>(null);
  const [renameModal, setRenameModal] = useState<{ id: string, type: 'pasta' | 'arquivo', nome: string } | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{ id: string, type: 'pasta' | 'arquivo', nome: string } | null>(null);
  const [newName, setNewName] = useState('');
  
  useEffect(() => {
    if (obraId) {
        const apoio = apoioPorObra[obraId];
        const synced = sincronizarApoioDaObra(apoio);
        
        // Check if data is actually different to avoid infinite loop
        if (JSON.stringify(apoio) !== JSON.stringify(synced)) {
            initApoio(obraId, synced);
        }
    }
  }, [obraId, apoioPorObra, initApoio]);
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') === 'apoio' ? 'Apoio' : 'Pendências');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isEditPanelOpen, setIsEditPanelOpen] = useState(false);
  const [editingPendencia, setEditingPendencia] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [pendenciaTexto, setPendenciaTexto] = useState('');
  const [lembreteAtivo, setLembreteAtivo] = useState(false);
  const [dataDaTarefa, setDataDaTarefa] = useState('');
  const [dataDoLembrete, setDataDoLembrete] = useState('');
  const [avisarTodos, setAvisarTodos] = useState(false);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const obra = obras.find(o => o.id === obraId);
  if (!obra) {
      return (
          <div className="p-6 text-center mt-20">
              <h1 className="text-xl font-bold mb-4">Obra não encontrada</h1>
              <button onClick={() => navigate('/obras')} className="bg-action text-white py-2 px-4 rounded-xl">Voltar para obras</button>
          </div>
      )
  }

  const pendencias = pendenciasPorObra[obra.id] || [];
  const completedCount = pendencias.filter(p => p.status === 'Concluído').length;
  const totalCount = pendencias.length;

  const isPast = (dateStr?: string) => {
    return dateStr ? new Date(dateStr) < new Date() : false;
  };

  const groupedPendencias = useMemo(() => {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    const groups: Record<string, typeof pendencias> = {};
    pendencias.forEach(p => {
        const date = new Date(p.dataCriacao).toDateString();
        const key = date === today ? 'Hoje' : date === yesterday ? 'Ontem' : date;
        if (!groups[key]) groups[key] = [];
        groups[key].push(p);
    });
    return groups;
  }, [pendencias]);

  const validate = useMemo(() => {
    let errors: { [key: string]: string } = {};
    if (!pendenciaTexto) errors.texto = "Digite a descrição da pendência.";
    if (lembreteAtivo) {
        if (!dataDaTarefa) errors.dataTarefa = "Selecione a data e o horário da tarefa.";
        if (!dataDoLembrete) errors.dataLembrete = "Selecione a data e o horário do lembrete.";
        if (dataDaTarefa && dataDoLembrete && new Date(dataDoLembrete) >= new Date(dataDaTarefa)) {
            errors.comparacao = "O lembrete deve acontecer antes do horário da tarefa.";
        }
    }
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
  }, [pendenciaTexto, lembreteAtivo, dataDaTarefa, dataDoLembrete]);

  const handleAddPendencia = () => {
    if (!validate.isValid) return;

    addPendencia(obra.id, {
        id: Date.now().toString(),
        obraId: obra.id,
        texto: pendenciaTexto,
        status: 'Pendente',
        dataCriacao: new Date().toISOString(),
        criadoPor: 'Stephanie Maciel',
        lembreteAtivo,
        dataTarefa: lembreteAtivo ? dataDaTarefa : undefined,
        dataLembrete: lembreteAtivo ? dataDoLembrete : undefined,
        avisarTodos,
    });
    showToast("Pendência criada com sucesso");
    setPendenciaTexto('');
    setLembreteAtivo(false);
    setDataDaTarefa('');
    setDataDoLembrete('');
    setAvisarTodos(false);
    setIsPanelOpen(false);
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {toast && (
          <div className="fixed top-4 left-4 right-4 z-50 bg-green-500 text-white p-4 rounded-lg flex items-center gap-2 shadow-lg">
              <Check size={20}/>
              <span>{toast}</span>
          </div>
      )}
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b">
        <button onClick={() => navigate('/obras')} className="text-text-main"><ArrowLeft /></button>
        <span className="font-bold text-text-main">Obra</span>
        <button onClick={() => setShowOptionsMenu(true)} className="text-text-main"><MoreVertical size={20}/></button>
      </div>
      
      <BottomSheet isOpen={showOptionsMenu} onClose={() => setShowOptionsMenu(false)}>
        <button 
          onClick={() => {
            const isArchived = obra.status === 'Arquivada';
            isArchived ? restaurarObra(obra.id) : arquivarObra(obra.id);
            setShowOptionsMenu(false);
            showToast(isArchived ? "Obra restaurada" : "Obra arquivada");
          }}
          className="block w-full py-4 text-left font-semibold text-action"
        >
            {obra.status === 'Arquivada' ? 'Restaurar obra' : 'Arquivar obra'}
        </button>
        <button 
          onClick={() => {
              setShowOptionsMenu(false);
              setShowDeleteModal(true);
          }}
          className="block w-full py-4 text-left font-semibold text-red-600"
        >
            Excluir obra
        </button>
        <button onClick={() => setShowOptionsMenu(false)} className="block w-full py-4 text-left font-semibold text-gray-500">Cancelar</button>
      </BottomSheet>

      <Modal 
        isOpen={showDeleteModal} 
        onClose={() => setShowDeleteModal(false)}
        title="Excluir obra?"
      >
        <p className="mb-6">Essa ação vai apagar esta obra e todos os dados vinculados a ela. Essa ação não pode ser desfeita.</p>
        <div className="flex gap-2 justify-end">
            <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 font-semibold">Cancelar</button>
            <button onClick={() => {
                deleteObra(obra.id);
                navigate('/obras');
            }} className="px-4 py-2 bg-red-600 text-white rounded font-semibold">Excluir</button>
        </div>
      </Modal>

      {/* Obra Name */}
      <h1 className="p-4 pt-2 pb-0 text-3xl font-bold">{obra.nome}</h1>

      {/* Tabs */}
      <div className="flex border-b overflow-x-auto">
        {['Pendências', 'Ambientes', 'Apoio', 'Documentos'].map(tab => (
            <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 p-4 text-sm font-semibold whitespace-nowrap ${activeTab === tab ? 'text-action border-b-2 border-action' : 'text-text-secondary'}`}
            >
                {tab}
            </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'Pendências' && (
            totalCount === 0 ? (
                <div className="text-center mt-10">
                    <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center text-action">
                        <Plus size={64}/>
                    </div>
                    <h2 className="text-xl font-bold mb-2">Organize seu dia</h2>
                    <p className="text-text-secondary mb-6 px-10">Adicione tarefas para controlar atividades, prazos e execuções deste projeto</p>
                    <button onClick={() => setIsPanelOpen(true)} className="bg-action text-white py-3 px-8 rounded-xl font-semibold">Adicionar pendência</button>
                </div>
            ) : (
                <div className="space-y-6">
                    <p className="text-sm font-semibold">{completedCount} de {totalCount} itens finalizados</p>
                    {Object.entries(groupedPendencias).map(([date, group]) => (
                        <div key={date}>
                            <h3 className="font-bold text-gray-700 mb-2">{date}</h3>
                            {group.map(p => {
                                const showAlert = !p.status.includes('Concluído') && p.dataTarefa && isPast(p.dataTarefa);
                                return (
                                    <div key={p.id} className="flex items-center gap-3 py-3 border-b" onClick={() => {
                                        setEditingPendencia(p);
                                        setIsEditPanelOpen(true);
                                    }}>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                togglePendenciaStatus(obra.id, p.id);
                                            }}
                                            className={`w-6 h-6 rounded border-2 flex items-center justify-center ${p.status === 'Concluído' ? 'bg-action border-action' : 'border-gray-300'}`}
                                        >
                                            {p.status === 'Concluído' && <Check size={16} className="text-white"/>}
                                        </button>
                                        {showAlert && <AlertTriangle size={20} className="text-red-500"/>}
                                        <span className={`flex-1 ${p.status === 'Concluído' ? 'line-through text-gray-400' : ''}`}>{p.texto}</span>
                                        {p.lembreteAtivo && p.dataLembrete && <Bell size={18} className="text-gray-400"/>}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                    <button 
                      onClick={() => setIsPanelOpen(true)} 
                      className="fixed bottom-6 right-6 w-14 h-14 bg-action text-white rounded-full shadow-lg flex items-center justify-center"
                    >
                      <Plus size={32} />
                    </button>
                </div>
            )
        )}
        {activeTab === 'Ambientes' && (
            <div className="space-y-4">
                 {(!ambientesPorObra[obra.id] || ambientesPorObra[obra.id].length === 0) ? (
                     <div className="text-center mt-10">
                        <p className="text-text-secondary mb-6">Nenhum ambiente foi cadastrado</p>
                        <button onClick={() => navigate(`/obras/${obra.id}/adicionar-ambiente`)} className="bg-action text-white py-3 px-8 rounded-xl font-semibold mb-4">Adicionar ambiente</button>
                     </div>
                 ) : (
                     <div className="flex flex-col">
                        {ambientesPorObra[obra.id].map(a => (
                            <button key={a.id} onClick={() => navigate(`/obras/${obra.id}/ambiente/${a.id}`)} className="p-4 border-b flex justify-between items-center text-left">
                                {a.nome} <span>&gt;</span>
                            </button>
                        ))}
                     </div>
                 )}
                 <button 
                  onClick={() => navigate(`/obras/${obra.id}/adicionar-ambiente`)} 
                  className="fixed bottom-6 right-6 w-14 h-14 bg-action text-white rounded-full shadow-lg flex items-center justify-center"
                >
                  <Plus size={32} />
                </button>
            </div>
        )}
        {activeTab === 'Apoio' && (
            <div className="space-y-1">
                {(apoioPorObra[obra.id] || []).map((etapa) => {
                    const subitens = etapa.subitens || [];
                    const totalEtapa = subitens.length;
                    const concluidoEtapa = subitens.filter(i => i.concluido).length;
                    const isCompleted = totalEtapa > 0 && concluidoEtapa === totalEtapa;
                    return (
                        <button key={etapa.id} onClick={() => navigate(`/obras/${obra.id}/apoio/${etapa.id}`)} className="p-4 border-b flex justify-between items-center text-left w-full">
                            <span>{etapa.titulo}</span>
                            <span className="text-sm text-text-secondary flex items-center gap-2">
                                {totalEtapa === 0 ? <span className="text-action">Iniciar</span> : isCompleted ? (
                                    <>
                                        {concluidoEtapa} / {totalEtapa}
                                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <Check size={14} className="text-green-600"/>
                                        </div>
                                    </>
                                ) : (
                                    `${concluidoEtapa} / ${totalEtapa}`
                                )}
                            </span>
                        </button>
                    )
                })}
            </div>
        )}
        {activeTab === 'Documentos' && (
            <div className="relative min-h-[50vh]">
                {activeFolder && (
                    <button onClick={() => setActiveFolder(null)} className="mb-4 flex items-center text-sm font-semibold text-action">&lt; Voltar</button>
                )}
                
                {(() => {
                    const docsDaObra = documentosPorObra?.[obraId!] || { pastas: [], arquivos: [] };
                    const arquivos = docsDaObra.arquivos || [];
                    
                    if (!activeFolder && docsDaObra.pastas.length === 0 && arquivos.filter(f => !f.pastaId).length === 0) {
                        return (
                            <div className="text-center mt-10">
                                <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">📂</div>
                                <h2 className="text-lg font-bold mb-2">Sem arquivos</h2>
                                <p className="text-text-secondary px-10">Crie pastas ou envie documentos para organizar os projetos da obra.</p>
                            </div>
                        );
                    }
                    
                    const arquivosNaPasta = activeFolder ? arquivos.filter(d => d.pastaId === activeFolder) : [];


                    if (activeFolder && arquivosNaPasta.length === 0) {
                       return (
                          <div className="text-center mt-10">
                              <h2 className="text-lg font-bold mb-2">Nenhum arquivo nesta pasta</h2>
                              <p className="text-text-secondary">Adicione projetos, fotos, vídeos ou documentos.</p>
                          </div>
                      );
                    }

                    return (
                        <div className="space-y-2">
                             {!activeFolder ? (
                                 <>
                                  {docsDaObra.pastas.map(pasta => {
                                      const qtd = arquivos.filter(f => f.pastaId === pasta.id).length;
                                      return (
                                        <div key={pasta.id} className="w-full p-4 border-b flex items-center justify-between text-left">
                                            <button onClick={() => setActiveFolder(pasta.id)} className="flex items-center gap-3 flex-1">
                                                <span className="text-2xl">📁</span>
                                                <div>
                                                    <p className="font-semibold">{pasta.nome}</p>
                                                    <p className="text-xs text-text-secondary">{qtd} arquivos</p>
                                                </div>
                                            </button>
                                            <button onClick={() => setActionMenu({id: pasta.id, type: 'pasta', nome: pasta.nome})}><MoreVertical className="text-gray-400"/></button>
                                        </div>
                                    );
                                  })}
                                  {arquivos.filter(f => !f.pastaId).map(doc => (
                                      <div key={doc.id} className="w-full p-4 border-b flex items-center gap-3">
                                          <span className="text-2xl">{doc.tipo === 'foto' ? '🖼️' : doc.tipo === 'video' ? '🎥' : '📄'}</span>
                                          <div className="flex-1">
                                              <p className="font-semibold">{doc.nome}</p>
                                              <p className="text-xs text-text-secondary">{doc.tamanho} • {new Date(doc.dataEnvio).toLocaleDateString()}</p>
                                          </div>
                                          <button onClick={() => setActionMenu({id: doc.id, type: 'arquivo', nome: doc.nome})}><MoreVertical className="text-gray-400"/></button>
                                      </div>
                                  ))}
                                 </>
                             ) : (
                                arquivosNaPasta.map(doc => (
                                    <div key={doc.id} className="w-full p-4 border-b flex items-center gap-3">
                                        <span className="text-2xl">{doc.tipo === 'foto' ? '🖼️' : doc.tipo === 'video' ? '🎥' : '📄'}</span>
                                        <div className="flex-1">
                                            <p className="font-semibold">{doc.nome}</p>
                                            <p className="text-xs text-text-secondary">{doc.tamanho} • {new Date(doc.dataEnvio).toLocaleDateString()}</p>
                                        </div>
                                        <button onClick={() => setActionMenu({id: doc.id, type: 'arquivo', nome: doc.nome})}><MoreVertical className="text-gray-400"/></button>
                                    </div>
                                ))
                             )}
                             
                            {actionMenu && (
                                <BottomSheet isOpen={!!actionMenu} onClose={() => setActionMenu(null)}>
                                    <button onClick={() => { setRenameModal(actionMenu); setNewName(actionMenu.nome); setActionMenu(null); }} className="block w-full py-4 text-left font-semibold border-b">Renomear</button>
                                    <button onClick={() => { setDeleteConfirmation(actionMenu); setActionMenu(null); }} className="block w-full py-4 text-left font-semibold text-red-600">Excluir</button>
                                    <button onClick={() => setActionMenu(null)} className="block w-full py-4 text-left font-semibold text-gray-500">Cancelar</button>
                                </BottomSheet>
                            )}

                            {renameModal && (
                                <Modal isOpen={!!renameModal} onClose={() => setRenameModal(null)} title={`Renomear ${renameModal.type}`}>
                                    <input value={newName} onChange={e => setNewName(e.target.value)} className="w-full p-3 border rounded-xl mb-4"/>
                                    <div className="flex gap-2 justify-end">
                                        <button onClick={() => setRenameModal(null)} className="px-4 py-2">Cancelar</button>
                                        <button onClick={() => {
                                            if(renameModal.type === 'pasta') renamePasta(obraId!, renameModal.id, newName);
                                            else renameDocumento(obraId!, renameModal.id, newName);
                                            setRenameModal(null);
                                        }} className="px-4 py-2 bg-action text-white rounded font-semibold">Salvar</button>
                                    </div>
                                </Modal>
                            )}

                             {deleteConfirmation && (
                                <Modal isOpen={!!deleteConfirmation} onClose={() => setDeleteConfirmation(null)} title={`Excluir ${deleteConfirmation.type}?`}>
                                    <p className="mb-6">{deleteConfirmation.type === 'pasta' ? "Deseja excluir esta pasta e todos os arquivos dentro dela?" : "Deseja excluir este arquivo?"}</p>
                                    <div className="flex gap-2 justify-end">
                                        <button onClick={() => setDeleteConfirmation(null)} className="px-4 py-2">Cancelar</button>
                                        <button onClick={() => {
                                            if(deleteConfirmation.type === 'pasta') deletePasta(obraId!, deleteConfirmation.id);
                                            else deleteDocumento(obraId!, deleteConfirmation.id);
                                            setDeleteConfirmation(null);
                                        }} className="px-4 py-2 bg-red-600 text-white rounded font-semibold">Excluir</button>
                                    </div>
                                </Modal>
                            )}
                        </div>
                    );
                })()}

                <button 
                  onClick={() => setShowAddMenu(true)} 
                  className="fixed bottom-6 right-6 w-14 h-14 bg-action text-white rounded-full shadow-lg flex items-center justify-center z-30"
                >
                  <Plus size={32} />
                </button>
                
                {showAddMenu && (
                    <BottomSheet isOpen={showAddMenu} onClose={() => setShowAddMenu(false)}>
                        {isCreatingFolder ? (
                            <div className="space-y-4">
                                <h3 className="font-bold">Criar pasta</h3>
                                <input value={newFolderName} onChange={e => setNewFolderName(e.target.value)} placeholder="Nome da pasta" className="w-full p-3 border rounded-xl"/>
                                <button onClick={() => {
                                    if(newFolderName) {
                                        addPasta(obraId!, {id: Date.now().toString(), nome: newFolderName, dataCriacao: new Date().toISOString()});
                                        setNewFolderName('');
                                        setIsCreatingFolder(false);
                                        setShowAddMenu(false);
                                    }
                                }} className="w-full bg-action text-white py-3 rounded-xl font-semibold">Criar</button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <button onClick={() => setIsCreatingFolder(true)} className="block w-full py-3 text-left font-semibold border-b">Criar pasta</button>
                                <button onClick={() => {
                                    addDocumento(obraId!, activeFolder || undefined, {id: Date.now().toString(), pastaId: activeFolder || undefined, nome: 'Arquivo_' + Date.now().toString().slice(-4), tipo: 'arquivo', tamanho: '5MB', dataEnvio: new Date().toISOString()});
                                    setShowAddMenu(false);
                                }} className="block w-full py-3 text-left font-semibold border-b">Escolher dos arquivos</button>
                                <button onClick={() => {
                                    addDocumento(obraId!, activeFolder || undefined, {id: Date.now().toString(), pastaId: activeFolder || undefined, nome: 'Foto_' + Date.now().toString().slice(-4), tipo: 'foto', tamanho: '2MB', dataEnvio: new Date().toISOString()});
                                    setShowAddMenu(false);
                                }} className="block w-full py-3 text-left font-semibold">Escolher foto ou vídeo</button>
                            </div>
                        )}
                    </BottomSheet>
                )}
            </div>
        )}
      </div>

      <BottomSheet isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} title="Adicionar pendência">
        <p className="text-sm text-text-secondary mb-4">Organize o seu dia de forma rápida</p>
        <textarea 
            value={pendenciaTexto} 
            onChange={e => setPendenciaTexto(e.target.value)} 
            placeholder="Digite ou fale a sua anotação"
            className="w-full p-3 border rounded-xl mb-1 text-sm h-24"
            maxLength={100}
        ></textarea>
        {validate.errors.texto && <p className="text-red-500 text-xs mb-2">{validate.errors.texto}</p>}
        <div className="text-xs text-text-secondary text-right mb-4">{pendenciaTexto.length}/100</div>
        
        <button className="flex items-center gap-2 text-action font-semibold mb-6">
            <Mic size={20}/> Gravar áudio
        </button>

        <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold">Ativar lembrete</span>
            <button 
              onClick={() => {
                setLembreteAtivo(!lembreteAtivo);
                if(lembreteAtivo) {
                    setDataDaTarefa('');
                    setDataDoLembrete('');
                }
              }}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${lembreteAtivo ? 'bg-action' : 'bg-gray-300'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${lembreteAtivo ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
        </div>

        {lembreteAtivo && (
            <div className="space-y-4 mb-4">
                <div>
                    <label className="block text-xs font-semibold text-text-secondary mb-1">Data da tarefa</label>
                    <input type="datetime-local" value={dataDaTarefa} onChange={e => setDataDaTarefa(e.target.value)} className="w-full p-3 border rounded-xl text-sm" />
                    {validate.errors.dataTarefa && <p className="text-red-500 text-xs mt-1">{validate.errors.dataTarefa}</p>}
                </div>
                <div>
                    <label className="block text-xs font-semibold text-text-secondary mb-1">Data do lembrete</label>
                    <input type="datetime-local" value={dataDoLembrete} onChange={e => setDataDoLembrete(e.target.value)} className="w-full p-3 border rounded-xl text-sm" />
                    {validate.errors.dataLembrete && <p className="text-red-500 text-xs mt-1">{validate.errors.dataLembrete}</p>}
                    {validate.errors.comparacao && <p className="text-red-500 text-xs mt-1">{validate.errors.comparacao}</p>}
                </div>
            </div>
        )}

        <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-semibold">Avisar todos da obra</span>
            <input type="checkbox" checked={avisarTodos} onChange={e => setAvisarTodos(e.target.checked)} className="w-6 h-6"/>
        </div>

        <button 
            onClick={handleAddPendencia}
            disabled={!validate.isValid}
            className="w-full bg-action text-white py-4 rounded-xl font-semibold disabled:bg-gray-300"
        >
            Adicionar
        </button>
      </BottomSheet>
      
      {/* Edit Panel */}
      <BottomSheet isOpen={isEditPanelOpen && !!editingPendencia} onClose={() => setIsEditPanelOpen(false)} title="Editar pendência">
        {editingPendencia && (
            <>
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => {
                    if (editingPendencia && confirm('Tem certeza que deseja excluir esta pendência?')) {
                        useObraStore.getState().deletePendencia(obra.id, editingPendencia.id);
                        showToast("Pendência excluída");
                        setIsEditPanelOpen(false);
                    }
                }} className="text-red-500"><Trash2/></button>
            </div>
            <div className="space-y-4 text-sm text-text-secondary">
                <p>Criado por: {editingPendencia.criadoPor}</p>
                <p>Criado em: {new Date(editingPendencia.dataCriacao).toLocaleString()}</p>
            </div>
            <textarea 
                value={editingPendencia.texto} 
                onChange={e => setEditingPendencia({...editingPendencia, texto: e.target.value})}
                className="w-full p-3 border rounded-xl my-4 text-sm h-24"
                maxLength={100}
            ></textarea>
            <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-semibold">Data limite</span>
                <input type="datetime-local" value={editingPendencia.dataTarefa || ''} 
                       onChange={e => setEditingPendencia({...editingPendencia, dataTarefa: e.target.value})}
                       className="p-3 border rounded-xl text-sm" />
            </div>
            <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-semibold">Lembrete para</span>
                <input type="datetime-local" value={editingPendencia.dataLembrete || ''} 
                       onChange={e => setEditingPendencia({...editingPendencia, dataLembrete: e.target.value})}
                       className="p-3 border rounded-xl text-sm" />
            </div>
            <button 
                onClick={() => {
                    if (editingPendencia) {
                        useObraStore.getState().editPendencia(obra.id, editingPendencia);
                        showToast("Pendência atualizada");
                        setIsEditPanelOpen(false);
                    }
                }}
                className="w-full bg-action text-white py-4 rounded-xl font-semibold"
            >
                Salvar
            </button>
            </>
        )}
      </BottomSheet>
    </div>
  );
}

