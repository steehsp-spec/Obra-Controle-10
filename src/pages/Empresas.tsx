import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Plus } from 'lucide-react';

export default function Empresas() {
  const navigate = useNavigate();
  const { empresas, setEmpresaAtiva } = useObraStore();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
        <h1 className="text-xl font-bold">Minhas empresas</h1>
      </header>

      <div className="p-4 space-y-4">
        {empresas.map(empresa => (
            <div key={empresa.id} className={`bg-white p-4 rounded-xl shadow-sm border ${empresa.isAtiva ? 'border-blue-500' : 'border-gray-100'} flex justify-between items-center`} onClick={() => setEmpresaAtiva(empresa.id)}>
                <div>
                  <h3 className="font-bold text-sm">{empresa.nome}</h3>
                  <p className="text-xs text-gray-500">{empresa.funcaoUsuario}</p>
                  {empresa.isAtiva && <p className="text-xs text-blue-600 font-bold mt-1">Empresa ativa</p>}
                </div>
                <span className="text-xs bg-gray-100 p-2 rounded">{empresa.plano}</span>
            </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
        <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white p-4 rounded-xl font-bold">
            <Plus className="w-5 h-5"/> Cadastrar empresa
        </button>
      </div>
    </div>
  );
}
