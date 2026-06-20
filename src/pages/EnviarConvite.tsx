import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft } from 'lucide-react';

export default function EnviarConvite() {
  const navigate = useNavigate();
  const { obras, adicionarMembro, empresas } = useObraStore();
  const empresaAtiva = empresas.find(e => e.isAtiva);
  const obrasAtivas = empresaAtiva ? obras.filter(o => o.empresaId === empresaAtiva.id) : [];
  
  const [email, setEmail] = useState('');
  const [funcao, setFuncao] = useState<'Administrador' | 'Colaborador' | ''>('');
  const [obrasSelecionadas, setObrasSelecionadas] = useState<string[]>([]);
  
  const handleSelectObra = (obraId: string) => {
    setObrasSelecionadas(prev => prev.includes(obraId) ? prev.filter(id => id !== obraId) : [...prev, obraId]);
  };

  const handleSelectAll = (checked: boolean) => {
    setObrasSelecionadas(checked ? obrasAtivas.map(o => o.id) : []);
  };

  const handleSubmit = () => {
    if (!email || !funcao || obrasSelecionadas.length === 0 || !empresaAtiva) return;
    
    adicionarMembro({
      id: crypto.randomUUID(),
      empresaId: empresaAtiva.id,
      email,
      funcao,
      obrasLiberadas: obrasSelecionadas,
      status: 'Convite pendente',
      dataCriacao: new Date().toISOString()
    });
    
    alert("Convite criado com sucesso");
    navigate('/mais/minha-equipe');
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
        <h1 className="text-xl font-bold">Enviar convite</h1>
      </header>

      <div className="p-4 space-y-6 pb-24">
        <h2 className="text-2xl font-bold">Convide um membro para sua equipe</h2>
        
        <div>
            <label className="block text-sm font-medium mb-1">E-mail</label>
            <input type="email" placeholder="Digite o e-mail" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border rounded-lg" />
        </div>
        
        <div>
            <label className="block text-sm font-medium mb-1">Função</label>
            <select value={funcao} onChange={e => setFuncao(e.target.value as any)} className="w-full p-3 border rounded-lg">
                <option value="">Selecione uma função</option>
                <option value="Administrador">Administrador</option>
                <option value="Colaborador">Colaborador</option>
            </select>
        </div>

        <div>
            <h3 className="text-lg font-bold">Obras</h3>
            <label className="flex items-center gap-2 mb-2">
                <input type="checkbox" checked={obrasSelecionadas.length === obras.length && obras.length > 0} onChange={e => handleSelectAll(e.target.checked)} />
                Selecionar todas
            </label>
            <div className="space-y-2">
                {obrasAtivas.map(obra => (
                    <label key={obra.id} className="flex items-center gap-2">
                        <input type="checkbox" checked={obrasSelecionadas.includes(obra.id)} onChange={() => handleSelectObra(obra.id)} />
                        {obra.nome}
                    </label>
                ))}
            </div>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 p-4 bg-white border-t border-gray-100 z-50">
        <button 
            disabled={!email || !funcao || obrasSelecionadas.length === 0} 
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold disabled:bg-blue-300 transition-colors"
        >
            Enviar Convite
        </button>
      </div>
    </div>
  );
}
