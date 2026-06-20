import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Camera, Mic, Plus } from 'lucide-react';

export default function AdicionarUrgencia() {
  const navigate = useNavigate();
  const { obras, addUrgencia, customServices, addCustomService } = useObraStore();
  
  const [formData, setFormData] = useState({
    obraId: '',
    titulo: '',
    descricao: '',
    servico: ''
  });
  const [expanded, setExpanded] = useState(false);
  const [newService, setNewService] = useState('');

  const baseServicos = [
    'Proteções', 'Alvenaria', 'Demolição', 'Contrapiso', 'Elétrica', 'Encanamento', 
    'Gesso', 'Drywall', 'Hidrossanitário', 'Pintura', 'Porcelanato', 'Revestimento', 
    'Vinílico', 'Laminado', 'Rodapé', 'Ar condicionado', 'Pedras naturais', 'Telhado / Cobertura'
  ];

  const moreServicos = [
    'Documentações', 'Ventilação / Exaustão', 'Automação', 'Rede de dados', 'CFTV / Segurança', 
    'Serralheria', 'Marcenaria', 'Marmoraria', 'Calhas e Rufos', 'Impermeabilização', 'Vidraçaria', 
    'Envidraçamento', 'Iluminação técnica', 'Paisagismo', 'Irrigação', 'Decoração / Montagem', 
    'Papel de parede', 'Boiserie / Painéis 3D', 'Limpeza', 'Limpeza pós-obra', 'Reunião', 
    'Gestão / Acompanhamento', 'Luminotécnica', 'Estrutura metálica', 'Concretagem', 'Fundações / Sapatas', 
    'Escadas (metálicas, madeira, concreto)', 'Jardinagem', 'Guarda-corpo', 'Acessibilidade', 
    'Isolamento acústico', 'Pavimentação externa', 'Comunicação visual / Sinalização'
  ];

  const allServicos = [...baseServicos, ...(expanded ? moreServicos : []), ...customServices];

  const isFormValid = formData.obraId && formData.titulo && formData.servico;

  const handleSubmit = () => {
    if (!isFormValid) return;

    const newId = crypto.randomUUID();
    const novaUrgencia = {
      id: newId,
      obraId: formData.obraId,
      titulo: formData.titulo,
      descricao: formData.descricao,
      servico: formData.servico,
      status: 'pendente' as const,
      criadoPor: 'Você',
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
      atualizacoes: [
        {
            id: crypto.randomUUID(),
            comentario: 'Urgência criada',
            criadoPor: 'Você',
            criadoEm: new Date().toISOString()
        }
      ],
    };

    addUrgencia(formData.obraId, novaUrgencia);
    navigate(`/urgencias/${newId}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col pb-24">
      <header className="flex items-center gap-4 p-4 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="text-gray-900">
            <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold">Urgências</h1>
      </header>
      
      <div className="p-6 flex-1 space-y-8">
        <div>
            <h2 className="text-2xl font-bold mb-2">Adicionar urgência</h2>
            <p className="text-gray-500">Crie uma urgência para sinalizar tarefas que precisam de atenção imediata.</p>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Título *</label>
            <input 
                type="text"
                className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50"
                placeholder="Informe o motivo da urgência"
                value={formData.titulo}
                onChange={(e) => setFormData({...formData, titulo: e.target.value})}
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
            <textarea 
                className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50"
                placeholder="Descreva a urgência aqui"
                value={formData.descricao}
                onChange={(e) => setFormData({...formData, descricao: e.target.value})}
            />
            <div className="text-right text-gray-400 text-sm mt-1">{formData.descricao.length}/500</div>
            <button className="text-blue-600 flex items-center gap-2 mt-2">
                <Mic className="w-5 h-5"/> Gravar áudio
            </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Obra *</label>
          <select 
            className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50"
            value={formData.obraId}
            onChange={(e) => setFormData({...formData, obraId: e.target.value})}
          >
            <option value="">Selecione</option>
            {obras.map(obra => <option key={obra.id} value={obra.id}>{obra.nome}</option>)}
          </select>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">Tipo de serviço *</label>
            <div className="flex flex-wrap gap-2 mb-4">
                {allServicos.map(s => (
                    <button 
                        key={s}
                        onClick={() => setFormData({...formData, servico: s})}
                        className={`px-4 py-2 rounded-lg border ${formData.servico === s ? 'bg-blue-100 border-blue-600 text-blue-800' : 'bg-white border-gray-200 text-gray-700'}`}
                    >
                        {s}
                    </button>
                ))}
            </div>
            <button 
                onClick={() => setExpanded(!expanded)}
                className="text-blue-600 font-medium mb-6"
            >
                {expanded ? 'Mostrar menos opções' : 'Mostrar mais opções'}
            </button>

            <div className="bg-gray-50 p-4 rounded-xl">
                <p className="font-medium mb-1">Não encontrou o serviço que precisava?</p>
                <p className="text-gray-500 text-sm mb-4">Você pode adicionar agora mesmo!</p>
                <div className="flex gap-2">
                    <input 
                        type="text" 
                        value={newService} 
                        onChange={(e) => setNewService(e.target.value)}
                        className="flex-1 p-3 border border-gray-200 rounded-lg"
                        placeholder="Novo tipo"
                    />
                    <button onClick={() => { if(newService) { addCustomService(newService); setFormData({...formData, servico: newService}); setNewService(''); } }} className="p-3 bg-white border border-gray-200 rounded-lg text-blue-600">
                        <Plus />
                    </button>
                </div>
            </div>
        </div>

        <button className="w-full p-4 border-2 border-dashed border-blue-600 text-blue-600 rounded-xl flex items-center justify-center gap-2">
            <Camera className="w-5 h-5"/> Tirar foto
        </button>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-10">
        <button 
            onClick={handleSubmit}
            disabled={!isFormValid}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg disabled:bg-blue-300 transition-colors"
        >
            Adicionar
        </button>
      </div>
    </div>
  );
}
