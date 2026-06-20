import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp, Plus, Check } from 'lucide-react';
import { useObraStore, APOIO_TEMPLATE } from '@/store/useObraStore';

export default function AdicionarObra() {
  const navigate = useNavigate();
  const { addObra, initApoio, addAmbientes } = useObraStore();
  
  const [activeAccordion, setActiveAccordion] = useState<string | null>('Detalhes');
  const [formData, setFormData] = useState({
    nome: '',
    tipo: 'Residencial',
    dataInicio: '',
    previsaoTermino: '',
    responsavel: 'Stephanie Maciel',
    endereco: '',
    cidade: '',
    estado: '',
    bairro: '',
    numero: '',
    complemento: '',
    enderecoExterior: false,
    semNumero: false,
    descricao: ''
  });

  const [materialApoioHabilitado, setMaterialApoioHabilitado] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('Checklist');
  const [etapasHabilitadas, setEtapasHabilitadas] = useState<Record<string, boolean>>(
      APOIO_TEMPLATE.reduce((acc, etapa) => ({ ...acc, [etapa.id]: true }), {})
  );

  const [ambientesSelecionados, setAmbientesSelecionados] = useState<string[]>([]);
  const [customAmbiente, setCustomAmbiente] = useState('');

  const AMBIENTES_SUGGESTED = ['Cozinha', 'Quarto', 'Banheiro', 'Sala de estar', 'Sala de jantar', 'Lavanderia', 'Garagem', 'Varanda', 'Escritório', 'Estúdio', 'Guarda-Roupa'];

  const toggleAccordion = (name: string) => setActiveAccordion(activeAccordion === name ? null : name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome) return;

    const obraId = Date.now().toString();

    addObra({
        id: obraId,
        nome: formData.nome,
        status: 'Em andamento',
        endereco: formData.endereco,
        cidade: formData.cidade,
        estado: formData.estado,
        dataInicio: formData.dataInicio,
        previsaoTermino: formData.previsaoTermino,
        responsavel: formData.responsavel,
        descricao: formData.descricao,
        progresso: 0,
    });

    if (materialApoioHabilitado) {
        const etapas = APOIO_TEMPLATE
            .filter(e => etapasHabilitadas[e.id])
            .map(e => ({ ...JSON.parse(JSON.stringify(e)) }));
        initApoio(obraId, etapas);
    }
    
    if (ambientesSelecionados.length > 0) {
        addAmbientes(obraId, ambientesSelecionados.map(nome => ({
            id: Date.now().toString() + nome,
            obraId,
            nome,
            dataCriacao: new Date().toISOString(),
            quantidadeFotos: 0,
            criadoPor: 'Stephanie Maciel'
        })));
    }

    alert('Obra criada com sucesso');
    navigate('/obras');
  };

  const Accordion = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="border border-gray-100 rounded-xl overflow-hidden mb-4 bg-gray-50">
        <button type="button" onClick={() => toggleAccordion(title)} className="w-full p-4 flex justify-between items-center font-semibold text-text-main">
            {title}
            {activeAccordion === title ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
        </button>
        {activeAccordion === title && <div className="p-4 bg-white border-t border-gray-100">{children}</div>}
    </div>
  );

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <button type="button" onClick={() => navigate(-1)}><ArrowLeft size={20}/></button>
          <h1 className="text-xl font-bold flex-1 text-center">Adicionar obra</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
              <label className="block text-sm font-semibold text-text-main mb-1">Nome da obra <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Digite o nome da obra" value={formData.nome} onChange={(e) => setFormData({...formData, nome: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" required/>
          </div>
          <div>
              <label className="block text-sm font-semibold text-text-main mb-1">Tipo <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Tipo" value={formData.tipo} onChange={(e) => setFormData({...formData, tipo: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" required/>
          </div>

          <p className="text-xs text-text-secondary py-2">Os campos abaixo são opcionais</p>

          <Accordion title="Detalhes">
              <div className="space-y-3">
                  <input type="date" placeholder="Previsão de início" value={formData.dataInicio} onChange={(e) => setFormData({...formData, dataInicio: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="date" placeholder="Previsão de término" value={formData.previsaoTermino} onChange={(e) => setFormData({...formData, previsaoTermino: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="text" placeholder="Responsável" value={formData.responsavel} onChange={(e) => setFormData({...formData, responsavel: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" />
              </div>
          </Accordion>

          <Accordion title="Localização">
              <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={formData.enderecoExterior} onChange={(e) => setFormData({...formData, enderecoExterior: e.target.checked})} /> Endereço no exterior</label>
                  <input type="text" placeholder="CEP" className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="text" placeholder="Endereço" value={formData.endereco} onChange={(e) => setFormData({...formData, endereco: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="text" placeholder="Cidade" value={formData.cidade} onChange={(e) => setFormData({...formData, cidade: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="text" placeholder="Estado" value={formData.estado} onChange={(e) => setFormData({...formData, estado: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="text" placeholder="Bairro" className="w-full p-3 border border-gray-200 rounded-xl" />
                  <input type="text" placeholder="Número" className="w-full p-3 border border-gray-200 rounded-xl" />
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Endereço sem número</label>
                  <input type="text" placeholder="Complemento" className="w-full p-3 border border-gray-200 rounded-xl" />
              </div>
          </Accordion>

          <Accordion title="Ambientes">
               <div className="flex flex-wrap gap-2 mb-4">
                  {AMBIENTES_SUGGESTED.map(amb => (
                      <button key={amb} type="button" onClick={() => setAmbientesSelecionados(prev => prev.includes(amb) ? prev.filter(a => a!==amb) : [...prev, amb])} className={`px-4 py-2 rounded-full text-sm border ${ambientesSelecionados.includes(amb) ? 'bg-action text-white' : 'border-gray-200'}`}>
                          {amb} {ambientesSelecionados.includes(amb) ? '×' : '+'}
                      </button>
                  ))}
               </div>
               <p className="text-xs text-text-secondary mb-2">Não encontrou o ambiente que precisava?</p>
               <div className="flex gap-2">
                  <input type="text" placeholder="Nome do ambiente" value={customAmbiente} onChange={(e) => setCustomAmbiente(e.target.value)} className="flex-1 p-3 border border-gray-200 rounded-xl" />
                  <button type="button" onClick={() => { if (customAmbiente && !ambientesSelecionados.includes(customAmbiente)) { setAmbientesSelecionados([...ambientesSelecionados, customAmbiente]); setCustomAmbiente(''); } }} className="bg-gray-100 p-3 rounded-xl"><Plus size={20}/></button>
               </div>
          </Accordion>

          <Accordion title="Apoio">
              <div className="space-y-4">
                  <label className="flex items-center justify-between text-sm font-semibold">
                      Habilitar material de apoio
                      <input type="checkbox" checked={materialApoioHabilitado} onChange={(e) => setMaterialApoioHabilitado(e.target.checked)} className="w-6 h-6" />
                  </label>
                  
                  {materialApoioHabilitado && (
                      <>
                          <select value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl">
                              <option value="Checklist">Checklist</option>
                          </select>
                          <div className="space-y-2">
                              {APOIO_TEMPLATE.map(etapa => (
                                  <label key={etapa.id} className="flex items-center justify-between p-2 border-b border-gray-100 text-sm">
                                      {etapa.titulo}
                                      <input type="checkbox" checked={etapasHabilitadas[etapa.id] || false} onChange={(e) => setEtapasHabilitadas({...etapasHabilitadas, [etapa.id]: e.target.checked})} className="w-5 h-5 accent-action" />
                                  </label>
                              ))}
                          </div>
                      </>
                  )}
              </div>
          </Accordion>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
             <button type="submit" className="w-full py-4 bg-action text-white rounded-xl font-bold shadow-lg">Criar obra</button>
          </div>
        </form>
      </div>
    </div>
  );
}
