import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function Suporte() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
        <header className="sticky top-0 bg-white p-4 flex items-center gap-4 border-b border-gray-100 z-10">
            <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6"/></button>
            <h1 className="text-xl font-bold">Suporte</h1>
        </header>
        <div className="p-4 space-y-4">
            <input type="text" placeholder="Assunto" className="w-full p-3 border rounded-lg"/>
            <textarea placeholder="Mensagem" className="w-full p-3 border rounded-lg h-32"/>
            <button onClick={() => alert("Solicitação enviada")} className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold">Enviar solicitação</button>
        </div>
    </div>
  );
}
