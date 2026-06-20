import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Trash2, Building, Wrench, Mic, Camera } from 'lucide-react';

export default function UrgenciaDetalhes() {
  const navigate = useNavigate();
  const { urgenciaId } = useParams();
  const { urgenciasPorObra, addAtualizacaoUrgencia, resolverUrgencia, iniciarUrgencia, deleteUrgencia } = useObraStore();
  
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [comentario, setComentario] = useState('');
  
  // Find urgencia from all obras
  const allUrgencias = Object.values(urgenciasPorObra).flat();
  const urgencia = allUrgencias.find(u => u.id === urgenciaId);
  const obra = useObraStore().obras.find(o => o.id === urgencia?.obraId);

  if (!urgencia) return <div>Urgência não encontrada</div>;

  const handleAlterarStatus = () => {
    if (urgencia.status === 'pendente') {
        iniciarUrgencia(urgencia.obraId, urgencia.id);
        alert("Urgência iniciada com sucesso");
        navigate('/urgencias', { state: { initialTab: 'Em andamento' } });
    } else if (urgencia.status === 'em_andamento') {
        resolverUrgencia(urgencia.obraId, urgencia.id);
        alert("Urgência resolvida com sucesso");
        navigate('/urgencias', { state: { initialTab: 'Resolvidas' } });
    }
  };

  const handleExcluir = () => {
    deleteUrgencia(urgencia.obraId, urgencia.id);
    navigate('/urgencias');
  };

  const handlePublicar = () => {
    addAtualizacaoUrgencia(urgencia.obraId, urgencia.id, {
        id: crypto.randomUUID(),
        comentario,
        criadoPor: 'Você',
        criadoEm: new Date().toISOString()
    });
    setComentario('');
    setShowBottomSheet(false);
    alert("Atualização publicada com sucesso");
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <header className="sticky top-0 bg-white flex items-center justify-between p-4 border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)} className="text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold">Detalhes da urgência</h1>
        <button onClick={handleExcluir} className="text-red-600">
          <Trash2 className="w-6 h-6" />
        </button>
      </header>

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-2">{urgencia.titulo}</h2>
        <p className="text-gray-600 text-lg mb-8">{urgencia.descricao}</p>

        <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-4 text-gray-500"><Building className="w-6 h-6"/> <span className="text-lg">Obra</span></div>
                <div className="font-bold text-lg">{obra?.nome || 'Desconhecida'}</div>
            </div>
            <div className="border-t border-gray-100"></div>
            <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-4 text-gray-500"><Wrench className="w-6 h-6"/> <span className="text-lg">Serviço</span></div>
                <div className="font-bold text-lg">{urgencia.servico}</div>
            </div>
        </div>

        <button onClick={() => setShowBottomSheet(true)} className="w-full py-4 bg-gray-100 rounded-2xl font-bold text-lg mb-12">
          Relatar atualização
        </button>

        <div className="relative pl-8 space-y-8">
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-200"></div>
            
            {/* Timeline items - Mockup logic, needs store update to have status log */}
            <div className="relative">
                <div className="absolute -left-[30px] w-6 h-6 rounded-full bg-blue-100 border-4 border-white"></div>
                <p className="text-gray-400 text-sm">Criado em</p>
                <p className="font-bold">{new Date(urgencia.criadoEm).toLocaleString()}</p>
            </div>
            
            {urgencia.atualizacoes.map(a => (
                <div key={a.id} className="relative">
                    <div className="absolute -left-[30px] w-6 h-6 rounded-full bg-blue-100 border-4 border-white"></div>
                    <p className="text-gray-400 text-sm">Atualização</p>
                    <p className="font-bold">{new Date(a.criadoEm).toLocaleString()}</p>
                    <p className="text-gray-700">{a.comentario}</p>
                </div>
            ))}
        </div>
      </div>
      
      {urgencia.status !== 'resolvido' && (
        <div className="fixed bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white z-20">
            <button 
            onClick={handleAlterarStatus}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg"
            >
            {urgencia.status === 'pendente' ? 'Iniciar' : 'Marcar como resolvido'}
            </button>
        </div>
      )}

      {showBottomSheet && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
            <div className="bg-white w-full rounded-t-3xl p-6 pb-12 pt-4">
                <div className="flex justify-center mb-4"><div className="w-12 h-1 bg-gray-300 rounded-full"></div></div>
                <h3 className="text-2xl font-bold mb-4">Relatar atualização</h3>
                <textarea 
                    className="w-full h-32 p-4 border border-gray-200 rounded-xl mb-2"
                    placeholder="Descreva a atualização aqui"
                    maxLength={500}
                    value={comentario}
                    onChange={(e) => setComentario(e.target.value)}
                />
                <div className="text-right text-gray-500 text-sm mb-4">{comentario.length}/500</div>
                <div className="flex gap-4 mb-6">
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700">
                        <Mic className="w-5 h-5"/> Gravar áudio
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">
                        <Camera className="w-5 h-5"/> Tirar foto
                    </button>
                </div>
                <button 
                    onClick={handlePublicar}
                    disabled={!comentario}
                    className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg disabled:opacity-50"
                >
                    Publicar
                </button>
            </div>
        </div>
      )}
    </div>
  );
}
