import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Trash2, HardDrive, AlertTriangle } from 'lucide-react';
import type { Preferencias } from '@/store/useObraStore';

export default function ArmazenamentoChat() {
  const navigate = useNavigate();
  const { preferencias, updatePreferencias } = useObraStore();
  const [showConfirm, setShowConfirm] = useState(false);

  const toggleDownload = (key: 'downloadAutomaticoImagens' | 'downloadAutomaticoAudio' | 'downloadAutomaticoVideo' | 'downloadAutomaticoDoc', net: 'wifi' | 'dados') => {
      const current = preferencias[key];
      updatePreferencias({
          ...preferencias,
          [key]: { ...current, [net]: !current[net] }
      });
  };

  const DownloadToggle = ({ title, net, val, onClick }: { title: string, net: string, val: boolean, onClick: () => void }) => (
      <button onClick={onClick} className={`flex-1 p-2 rounded-lg text-xs font-bold border ${val ? 'bg-green-100 text-green-700 border-green-500' : 'bg-gray-100 text-gray-500 border-gray-100'}`}>
          {title} ({net})
      </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
        <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
            <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
            <h1 className="text-xl font-bold">Armazenamento</h1>
        </header>

        <div className="p-4 space-y-6">
            <div className="bg-white p-6 rounded-xl flex items-center gap-4 border border-gray-100">
                <HardDrive className="text-gray-400" size={40}/>
                <div>
                    <p className="text-xs text-gray-500">Total ocupado</p>
                    <p className="font-bold text-xl">0 B</p>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-lg font-bold">Download automático</h2>
                { (['Imagens', 'Audios', 'Videos', 'Docs'] as const).map((type) => {
                    const key = `downloadAutomatico${type}` as keyof Preferencias;
                    const val = preferencias[key] as { wifi: boolean, dados: boolean };
                    return (
                        <div key={type} className="space-y-2">
                          <p className="text-sm font-bold">{type}</p>
                          <div className="flex gap-2">
                             <DownloadToggle title={type} net="Wi-Fi" val={val.wifi} onClick={() => toggleDownload(key as any, 'wifi')} />
                             <DownloadToggle title={type} net="Dados" val={val.dados} onClick={() => toggleDownload(key as any, 'dados')} />
                          </div>
                        </div>
                    );
                })}
            </div>

            <div className="space-y-2">
                <h2 className="text-lg font-bold">Por conversa</h2>
                <div className="bg-white p-6 rounded-xl text-center text-gray-500">
                    Nenhum arquivo de chat salvo.
                </div>
            </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
            <button onClick={() => setShowConfirm(true)} className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 p-4 rounded-xl font-bold">
                <Trash2 size={20}/> Limpar tudo
            </button>
        </div>
        
        {showConfirm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
                <div className="bg-white p-6 rounded-xl w-full max-w-sm space-y-4">
                    <AlertTriangle className="text-red-600 w-12 h-12 mx-auto"/>
                    <h2 className="text-xl font-bold text-center">Limpar armazenamento?</h2>
                    <p className="text-gray-600 text-center text-sm">Todos os arquivos baixados das conversas serão removidos deste dispositivo. As mensagens não serão apagadas.</p>
                    <div className="flex gap-3">
                        <button onClick={() => setShowConfirm(false)} className="flex-1 p-3 rounded-xl border font-bold">Cancelar</button>
                        <button onClick={() => setShowConfirm(false)} className="flex-1 p-3 rounded-xl bg-red-600 text-white font-bold">Limpar tudo</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}
