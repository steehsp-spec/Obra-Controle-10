import { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Camera, Image as ImageIcon, Video, Trash2, X, Play } from 'lucide-react';
import { useObraStore, FotoVideo } from '@/store/useObraStore';

export default function AmbienteDetalhes() {
    const navigate = useNavigate();
    const { obraId, ambienteId } = useParams<{ obraId: string; ambienteId: string }>();
    const { obras, ambientesPorObra, registrosPorAmbiente, addRegistros, deleteRegistro } = useObraStore();
    const obra = obras.find(o => o.id === obraId);
    const ambiente = (ambientesPorObra[obraId || ''] || []).find(a => a.id === ambienteId);
    
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [previewBase64, setPreviewBase64] = useState<string[]>([]);
    const [registroView, setRegistroView] = useState<FotoVideo | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!obra || !ambiente) return <div>Ambiente não encontrado</div>;

    const registros = registrosPorAmbiente[ambiente.id] || [];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, tipo: 'foto' | 'video') => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        Promise.all(files.map(f => new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(f);
        }))).then(base64s => {
            const novosRegistros: FotoVideo[] = base64s.map((base64, index) => ({
                id: Date.now().toString() + index,
                obraId: obra.id,
                ambienteId: ambiente.id,
                tipo,
                arquivo: base64,
                dataCriacao: new Date().toISOString(),
                criadoPor: 'Stephanie Maciel'
            }));
            addRegistros(ambiente.id, novosRegistros);
            setIsPanelOpen(false);
        });
    };

    const count = registros.length;
    const countText = count === 0 ? '0 fotos' : `${count} ${count === 1 ? 'registro' : 'registros'}`;

    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="p-4 flex items-center gap-4 border-b">
                <button onClick={() => navigate(-1)}><ArrowLeft /></button>
                <span className="text-xs text-text-secondary">{obra.nome}</span>
            </div>
            
            <div className="p-4">
                <h1 className="text-3xl font-bold mb-1">{ambiente.nome}</h1>
                <p className="text-sm text-text-secondary mb-8">{countText}</p>
                
                {count === 0 ? (
                    <div className="text-center mt-20">
                        <h3 className="font-bold mb-2">Registre a evolução da sua obra</h3>
                        <p className="text-sm tex-text-secondary mb-6 text-center px-10">Tire fotos dos ambientes e acompanhe o progresso ao longo do tempo.</p>
                        <button onClick={() => setIsPanelOpen(true)} className="bg-action text-white py-3 px-8 rounded-xl font-semibold">Tirar foto</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-1">
                        {registros.map(r => (
                           <div key={r.id} className="aspect-square relative" onClick={() => setRegistroView(r)}>
                               <img src={r.arquivo} className="w-full h-full object-cover rounded" alt="registro" />
                               {r.tipo === 'video' && <Play className="absolute inset-0 m-auto text-white" />}
                           </div>
                        ))}
                    </div>
                )}
            </div>

            {count > 0 && <button onClick={() => setIsPanelOpen(true)} className="fixed bottom-6 right-6 w-14 h-14 bg-action text-white rounded-full shadow-lg flex items-center justify-center"><Plus size={32} /></button>}

            {/* Bottom Sheet */}
            {isPanelOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-20" onClick={() => setIsPanelOpen(false)}>
                    <div className="bg-white w-full rounded-t-3xl p-6" onClick={e => e.stopPropagation()}>
                        <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-4 p-4 w-full text-left font-semibold border-b">
                            <Camera /> Tirar foto
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleFileChange(e, 'foto')} />
                        </button>
                        <button onClick={() => { fileInputRef.current?.setAttribute('accept', 'image/*'); fileInputRef.current?.click(); }} className="flex items-center gap-4 p-4 w-full text-left font-semibold border-b">
                            <ImageIcon /> Escolher foto
                        </button>
                        <button onClick={() => { fileInputRef.current?.setAttribute('accept', 'video/*'); fileInputRef.current?.click(); }} className="flex items-center gap-4 p-4 w-full text-left font-semibold border-b">
                            <Video /> Escolher vídeo
                        </button>
                        <button onClick={() => setIsPanelOpen(false)} className="p-4 w-full text-center font-semibold text-gray-500">Cancelar</button>
                    </div>
                </div>
            )}

            {/* Magnified View */}
            {registroView && (
                <div className="fixed inset-0 bg-black p-4 flex flex-col justify-between z-30" onClick={() => setRegistroView(null)}>
                    <div className="flex justify-between items-center text-white">
                        <button onClick={() => setRegistroView(null)}><X/></button>
                        <span className="text-sm font-semibold">{ambiente.nome}</span>
                        <button onClick={() => {
                            if(confirm('Excluir?')) {
                                deleteRegistro(ambiente.id, registroView.id);
                                setRegistroView(null);
                            }
                        }} className="text-red-500"><Trash2/></button>
                    </div>
                    {registroView.tipo === 'foto' ? <img src={registroView.arquivo} className="w-full object-contain" /> : <video src={registroView.arquivo} controls className="w-full" />}
                    <div className="text-white text-xs space-y-1">
                        <p>{new Date(registroView.dataCriacao).toLocaleString()}</p>
                        <p>Criado por: {registroView.criadoPor}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
