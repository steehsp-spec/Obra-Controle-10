import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useObraStore } from '@/store/useObraStore';
import { ArrowLeft, Camera } from 'lucide-react';

export default function Perfil() {
  const navigate = useNavigate();
  const { perfil, updatePerfil, empresas } = useObraStore();
  const [formData, setFormData] = useState(perfil);
  const [activeTab, setActiveTab] = useState<'Dados' | 'Empresas'>('Dados');

  const handleSave = () => {
    updatePerfil(formData);
    alert("Perfil atualizado com sucesso");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
        <h1 className="text-xl font-bold">Meu perfil</h1>
      </header>

      <div className="bg-blue-50 p-6 flex flex-col items-center">
        <div className="relative w-24 h-24 mb-4">
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold">
                {perfil.nome[0].toUpperCase()}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full"><Camera size={16}/></button>
        </div>
        <h2 className="font-bold text-lg">{perfil.nome}</h2>
        <p className="text-gray-500 text-sm">{perfil.email}</p>
      </div>

      <div className="flex border-b border-gray-200 bg-white">
        <button className={`flex-1 p-4 font-bold ${activeTab === 'Dados' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setActiveTab('Dados')}>Dados Pessoais</button>
        <button className={`flex-1 p-4 font-bold ${activeTab === 'Empresas' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setActiveTab('Empresas')}>Empresas</button>
      </div>
      
      {activeTab === 'Dados' && (
          <div className="p-4 space-y-4">
              <input type="text" placeholder="Nome" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} className="w-full p-3 border rounded-lg" />
              <input type="email" placeholder="E-mail" value={formData.email} disabled className="w-full p-3 border rounded-lg bg-gray-100" />
              <input type="text" placeholder="Telefone" value={formData.telefone} onChange={e => setFormData({...formData, telefone: e.target.value})} className="w-full p-3 border rounded-lg" />
              <input type="date" value={formData.nascimento} onChange={e => setFormData({...formData, nascimento: e.target.value})} className="w-full p-3 border rounded-lg" />
              <input type="text" placeholder="CPF" value={formData.cpf} onChange={e => setFormData({...formData, cpf: e.target.value})} className="w-full p-3 border rounded-lg" />
              <button onClick={handleSave} className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold">Salvar</button>
          </div>
      )}
      
      {activeTab === 'Empresas' && (
          <div className="p-4 space-y-4">
              {empresas.map(empresa => (
                  <div key={empresa.id} className={`bg-white p-4 rounded-xl shadow-sm border ${empresa.isAtiva ? 'border-blue-500' : 'border-gray-100'}`}>
                      <h3 className="font-bold text-sm">{empresa.nome}</h3>
                      <p className="text-xs text-gray-500">{empresa.funcaoUsuario}</p>
                      {empresa.isAtiva && <p className="text-xs text-blue-600 font-bold mt-1">Empresa ativa</p>}
                  </div>
              ))}
          </div>
      )}
    </div>
  );
}
