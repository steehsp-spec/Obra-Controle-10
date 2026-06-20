import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, HardDrive } from 'lucide-react';

export default function ArmazenamentoChat() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
        <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
            <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
            <h1 className="text-xl font-bold">Armazenamento</h1>
        </header>

        <div className="p-4 space-y-4">
            <div className="bg-white p-6 rounded-xl flex items-center gap-4">
                <HardDrive className="text-gray-400" size={40}/>
                <div>
                    <p className="text-xs text-gray-500">Total ocupado</p>
                    <p className="font-bold text-xl">120 MB</p>
                </div>
            </div>
            <p className="text-center text-gray-500 p-4">Nenhum arquivo encontrado.</p>
        </div>
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
            <button className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 p-4 rounded-xl font-bold">
                <Trash2/> Limpar tudo
            </button>
        </div>
    </div>
  );
}
