import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { useObraStore } from '@/store/useObraStore';

const AMBIENTES_PREDEFINIDOS = [
    'Atendimento', 'Cozinha', 'Quarto', 'Banheiro', 'Sala de estar', 'Sala de jantar',
    'Lavanderia', 'Garagem', 'Varanda', 'Escritório', 'Estúdio', 'Guarda-Roupa',
    'Mezanino', 'Área técnica', 'Depósito', 'Estoque', 'Escritório administrativo'
];

export default function AdicionarAmbiente() {
    const navigate = useNavigate();
    const { obraId } = useParams<{ obraId: string }>();
    const { obras, addAmbientes } = useObraStore();
    const obra = obras.find(o => o.id === obraId);
    
    const [selecionados, setSelecionados] = useState<string[]>([]);
    const [customizado, setCustomizado] = useState('');

    if (!obra) return <div>Obra não encontrada</div>;

    const toggleAmbiente = (nome: string) => {
        if (selecionados.includes(nome)) {
            setSelecionados(selecionados.filter(s => s !== nome));
        } else {
            setSelecionados([...selecionados, nome]);
        }
    };

    const handleAddCustom = () => {
        if (!customizado) return;
        const normalized = customizado.trim();
        const exists = [...AMBIENTES_PREDEFINIDOS, ...selecionados].some(a => a.toLowerCase() === normalized.toLowerCase());
        if (exists) return; // Should probably show an error but instructions say prevent duplicates
        setSelecionados([...selecionados, normalized]);
        setCustomizado('');
    };

    const handleSalvar = () => {
        if (selecionados.length === 0) return;
        const ambientes = selecionados.map(nome => ({
            id: Date.now().toString() + nome,
            obraId: obra.id,
            nome,
            dataCriacao: new Date().toISOString(),
            quantidadeFotos: 0,
            criadoPor: 'Stephanie Maciel'
        }));
        addAmbientes(obra.id, ambientes);
        // Toast message: Ambientes adicionados com sucesso
        navigate(`/obras/${obra.id}`);
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="p-4 flex items-center gap-4">
                <button onClick={() => navigate(-1)}><ArrowLeft /></button>
                <div className="flex flex-col">
                    <span className="text-xs text-text-secondary">{obra.nome}</span>
                    <h1 className="text-xl font-bold">Adicionar o ambiente</h1>
                </div>
            </div>
            <div className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                    {AMBIENTES_PREDEFINIDOS.map(nome => (
                        <button 
                            key={nome}
                            onClick={() => toggleAmbiente(nome)}
                            className={`p-3 rounded-xl border flex justify-between ${selecionados.includes(nome) ? 'border-action bg-action/10' : 'border-gray-200'}`}
                        >
                            {nome} <Plus size={16} />
                        </button>
                    ))}
                </div>
                <div className="mt-6 border-t pt-6">
                    <h3 className="font-bold mb-2">Não encontrou o ambiente que precisava?</h3>
                    <p className="text-sm tex-text-secondary mb-4">Você pode adicionar agora mesmo!</p>
                    <div className="flex gap-2">
                        <input 
                            value={customizado} 
                            onChange={e => setCustomizado(e.target.value)}
                            placeholder="Digite o nome do ambiente"
                            className="flex-1 p-3 border rounded-xl"
                        />
                        <button onClick={handleAddCustom} className="bg-action text-white p-3 rounded-xl"><Plus/></button>
                    </div>
                </div>
                {selecionados.length > 0 && (
                    <button 
                        onClick={handleSalvar}
                        className="w-full bg-action text-white p-4 rounded-xl font-bold mt-6"
                    >
                        Adicionar
                    </button>
                )}
            </div>
        </div>
    );
}
