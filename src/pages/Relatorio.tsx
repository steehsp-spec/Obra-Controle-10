import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mic } from 'lucide-react';

export default function Relatorio() {
    const navigate = useNavigate();
    const [config, setConfig] = useState({ obra: '', periodo: 'Semanal', includes: [] as string[], obs: '' });
    
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
                <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
                <h1 className="text-xl font-bold">Gerar Relatório</h1>
            </header>
            <div className="p-4 space-y-6">
                <p className="text-gray-600">Configure as opções do relatório que deseja gerar.</p>
                {/* Form fields here */}
                <button onClick={() => alert("Relatório gerado com sucesso")} className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold">Gerar Relatório</button>
            </div>
        </div>
    );
}
