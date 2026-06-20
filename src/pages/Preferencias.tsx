import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import type { Preferencias } from '@/store/useObraStore';

export default function Preferencias() {
  const navigate = useNavigate();
  const { preferencias, updatePreferencias } = useObraStore();

  const toggle = (key: keyof Preferencias) => {
    updatePreferencias({...preferencias, [key]: !preferencias[key]});
  };

  const ToggleItem = ({ title, desc, active, onClick }: { title: string, desc: string, active: boolean, onClick: () => void }) => (
    <button onClick={onClick} className={`w-full text-left p-4 rounded-xl border ${active ? 'border-blue-500 bg-blue-50' : 'border-gray-100 bg-white'}`}>
      <h3 className="font-bold">{title}</h3>
      <p className="text-xs text-gray-500">{desc}</p>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
        <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
            <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
            <h1 className="text-xl font-bold">Preferências</h1>
        </header>

        <div className="p-4 space-y-6">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Alertas</h2>
            <ToggleItem title="Notificações de obras" desc="Alertas importantes sobre suas obras" active={preferencias.alertasObra} onClick={() => toggle('alertasObra')} />
            <ToggleItem title="Minhas notificações" desc="Receba alertas sobre suas próprias tarefas" active={preferencias.alertasMinhasTarefas} onClick={() => toggle('alertasMinhasTarefas')} />
            <ToggleItem title="Notificações de chat" desc="Receba alertas de novas mensagens no chat" active={preferencias.alertasChat} onClick={() => toggle('alertasChat')} />

            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Permissões</h2>
            <ToggleItem title="Localização" desc="Use a localização para identificar suas obras" active={preferencias.permissaoLocalizacao} onClick={() => toggle('permissaoLocalizacao')} />

            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Fotos</h2>
            <ToggleItem title="Câmera" desc="Tire fotos para registros e evidências" active={preferencias.permissaoCamera} onClick={() => toggle('permissaoCamera')} />
            <ToggleItem title="Salvar fotos" desc="Salvar fotos automaticamente no dispositivo" active={preferencias.salvarFotosAutomatico} onClick={() => toggle('salvarFotosAutomatico')} />
            <ToggleItem title="Horário nas fotos" desc="Mostrar data e hora nas fotos capturadas" active={preferencias.horarioNasFotos} onClick={() => toggle('horarioNasFotos')} />
            <ToggleItem title="Geolocalização nas fotos" desc="Incluir localização nas fotos capturadas" active={preferencias.geolocalizacaoNasFotos} onClick={() => toggle('geolocalizacaoNasFotos')} />

            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Armazenamento</h2>
            <button onClick={() => navigate('/mais/armazenamento-chat')} className="w-full flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100">
                <div>
                  <h3 className="font-bold">Armazenamento do chat</h3>
                  <p className="text-xs text-gray-500">Gerenciar mídias baixadas e download automático</p>
                </div>
                <ChevronRight className="text-gray-400" />
            </button>
        </div>
    </div>
  );
}
