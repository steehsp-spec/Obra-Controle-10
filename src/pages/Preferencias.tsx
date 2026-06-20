import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export default function Preferencias() {
  const navigate = useNavigate();
  const { preferencias, updatePreferencias } = useObraStore();

  const toggle = (key: keyof Preferencias) => {
    updatePreferencias({...preferencias, [key]: !preferencias[key]});
  };

  return (
    <div className="min-h-screen bg-gray-50">
        <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
            <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
            <h1 className="text-xl font-bold">Preferências</h1>
        </header>

        <div className="p-4 space-y-6">
            <h2 className="text-xl font-bold">Defina como quer usar o Obra Controle</h2>
            <div className="space-y-4">
                <button onClick={() => toggle('alertasObra')} className={`w-full text-left p-4 rounded-xl ${preferencias.alertasObra ? 'bg-blue-100' : 'bg-gray-100'}`}>
                    <h3 className="font-bold">Alertas de obras</h3>
                    <p className="text-xs">Alertas importantes sobre suas obras</p>
                </button>
                <div onClick={() => navigate('/mais/armazenamento-chat')} className="w-full flex items-center justify-between bg-white p-4 rounded-xl border">
                    <h3 className="font-bold">Armazenamento do chat</h3>
                    <ChevronRight />
                </div>
            </div>
        </div>
    </div>
  );
}
