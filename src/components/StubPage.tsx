import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function StubPage({ title, children }: { title: string, children: React.ReactNode }) {
  const navigate = useNavigate();
  return (
    <div className="p-4 bg-white min-h-screen">
      <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-action font-semibold">
        <ArrowLeft size={20}/> Voltar
      </button>
      <h1 className="text-2xl font-bold mb-6 text-text-main">{title}</h1>
      {children}
    </div>
  );
}
