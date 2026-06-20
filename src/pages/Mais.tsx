import { Header } from '@/components/Header';
import { useNavigate } from 'react-router-dom';
import { User, Building, CreditCard, Users, FileText, Settings, HelpCircle, Trash2, LogOut } from 'lucide-react';

export default function Mais() {
  const navigate = useNavigate();
  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      <Header title="Mais" />
      <div className="p-4 space-y-6">
        <div className="bg-white p-4 rounded-xl flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center font-bold text-2xl text-blue-600">SM</div>
            <div>
                <h2 className="font-bold text-lg">Stephanie Maciel</h2>
                <p className="text-sm text-gray-500">steeh.engenharia@gmail.com</p>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y">
            <button onClick={() => navigate('/mais/perfil')} className="w-full text-left p-4 flex items-center gap-3"><User size={20}/>Meu perfil</button>
            <button onClick={() => navigate('/mais/empresas')} className="w-full text-left p-4 flex items-center gap-3"><Building size={20}/>Minhas empresas</button>
            <button onClick={() => navigate('/mais/plano')} className="w-full text-left p-4 flex items-center gap-3"><CreditCard size={20}/>Meu plano</button>
            <button onClick={() => navigate('/mais/minha-equipe')} className="w-full text-left p-4 flex items-center gap-3"><Users size={20}/>Minha equipe</button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y">
            <button onClick={() => navigate('/mais/relatorio')} className="w-full text-left p-4 flex items-center gap-3"><FileText size={20}/>Gerar relatório</button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y">
            <button onClick={() => navigate('/mais/preferencias')} className="w-full text-left p-4 flex items-center gap-3"><Settings size={20}/>Preferências</button>
            <button onClick={() => navigate('/equipe/convidar')} className="w-full text-left p-4 flex items-center gap-3"><Users size={20}/>Enviar convite</button>
            <button onClick={() => navigate('/mais/suporte')} className="w-full text-left p-4 flex items-center gap-3"><HelpCircle size={20}/>Falar com suporte</button>
        </div>

        <div className="bg-red-50 rounded-xl shadow-sm border border-red-100 divide-y">
            <button onClick={() => alert("Excluir conta?")} className="w-full text-left p-4 flex items-center gap-3 text-red-600"><Trash2 size={20}/>Excluir conta</button>
            <button onClick={() => alert("Sair?")} className="w-full text-left p-4 flex items-center gap-3 text-red-600"><LogOut size={20}/>Sair</button>
        </div>
      </div>
    </div>
  );
}
