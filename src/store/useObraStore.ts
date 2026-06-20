import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface MembroEquipe {
  id: string;
  empresaId: string;
  email: string;
  funcao: 'Administrador' | 'Colaborador';
  obrasLiberadas: string[]; // List of Obra IDs
  status: 'Ativo' | 'Convite pendente';
  dataCriacao: string;
}

export interface Perfil {
  nome: string;
  email: string;
  telefone: string;
  nascimento: string;
  cpf: string;
  avatar?: string;
}

export interface Empresa {
  id: string;
  nome: string;
  funcaoUsuario: string;
  plano: string;
  isAtiva: boolean;
}

export interface Preferencias {
  alertasObra: boolean;
  alertasMinhasTarefas: boolean;
  alertasChat: boolean;
  permissaoLocalizacao: boolean;
  permissaoCamera: boolean;
  salvarFotosAutomatico: boolean;
  horarioNasFotos: boolean;
  geolocalizacaoNasFotos: boolean;
  downloadAutomaticoImagens: { wifi: boolean, dados: boolean };
  downloadAutomaticoAudio: { wifi: boolean, dados: boolean };
  downloadAutomaticoVideo: { wifi: boolean, dados: boolean };
  downloadAutomaticoDoc: { wifi: boolean, dados: boolean };
}

export interface Pendencia {
  id: string;
  obraId: string;
  texto: string;
  status: 'Pendente' | 'Concluído';
  dataCriacao: string;
  criadoPor: string;
  lembreteAtivo: boolean;
  dataTarefa?: string;
  dataLembrete?: string;
  avisarTodos: boolean;
  audioUrl?: string; // Stub
}

export interface Atualizacao {
  id: string;
  comentario: string;
  criadoPor: string;
  criadoEm: string;
  foto?: string;
  audioUrl?: string;
}

export interface Urgencia {
  id: string;
  obraId: string;
  titulo: string;
  descricao: string;
  servico: string;
  status: 'pendente' | 'em_andamento' | 'resolvido';
  criadoPor: string;
  criadoEm: string;
  atualizadoEm: string;
  resolvidoEm?: string;
  atualizacoes: Atualizacao[];
  foto?: string;
}

export interface Pasta {
  id: string;
  nome: string;
  dataCriacao: string;
}

export interface Documento {
  id: string;
  pastaId?: string;
  nome: string;
  tipo: 'arquivo' | 'foto' | 'video';
  tamanho: string;
  dataEnvio: string;
}

export interface DocsObra {
  pastas: Pasta[];
  arquivos: Documento[];
}

export interface Ambiente {
  id: string;
  obraId: string;
  nome: string;
  dataCriacao: string;
  quantidadeFotos: number;
  criadoPor: string;
}

export interface FotoVideo {
  id: string;
  obraId: string;
  ambienteId: string;
  tipo: 'foto' | 'video';
  arquivo: string; // Base64 for now
  dataCriacao: string;
  criadoPor: string;
  descricao?: string;
}

export interface ApoioItem {
    id: string; // itemId
    titulo: string;
    concluido: boolean;
    concluidoPor?: string;
    dataConclusao?: string; 
}

export interface ApoioEtapa {
    id: string;
    titulo: string;
    subitens: ApoioItem[];
}

export const APOIO_TEMPLATE: ApoioEtapa[] = [
    { id: '1', titulo: 'Demolição', subitens: [
        { id: '1-1', titulo: 'Demolição do forro', concluido: false },
        { id: '1-2', titulo: 'Demolição da parede', concluido: false },
        { id: '1-3', titulo: 'Demolição do piso', concluido: false }
    ] },
    { id: '2', titulo: 'Impermeabilização', subitens: [
        { id: '2-1', titulo: 'Preparação do primer na superfície', concluido: false },
        { id: '2-2', titulo: 'Instalação da manta asfáltica', concluido: false },
        { id: '2-3', titulo: 'Teste de estanqueidade 72 horas', concluido: false }
    ] },
    { id: '3', titulo: 'Contrapiso, azulejo e alvenaria', subitens: [
        { id: '3-1', titulo: 'Solda da estrutura de aço do menu board', concluido: false },
        { id: '3-2', titulo: 'Enchimento no piso da cozinha', concluido: false },
        { id: '3-3', titulo: 'Contrapiso no piso da cozinha', concluido: false },
        { id: '3-4', titulo: 'Assentamento de Gail no piso da cozinha', concluido: false },
        { id: '3-5', titulo: 'Elevação de alvenaria no balcão principal', concluido: false },
        { id: '3-6', titulo: 'Elevação de alvenaria no balcão passa-prato', concluido: false },
        { id: '3-7', titulo: 'Assentamento de cerâmica no balcão principal', concluido: false },
        { id: '3-8', titulo: 'Assentamento de cerâmica no balcão passa-prato', concluido: false },
        { id: '3-9', titulo: 'Assentamento de pastilhas no atendimento', concluido: false },
        { id: '3-10', titulo: 'Preparação da parede da cozinha', concluido: false },
        { id: '3-11', titulo: 'Assentamento de cerâmica na parede de divisão do atendimento', concluido: false },
        { id: '3-12', titulo: 'Assentamento de cerâmica na parede de divisão do estoque', concluido: false },
        { id: '3-13', titulo: 'Rejunte no atendimento', concluido: false },
        { id: '3-14', titulo: 'Rejunte nas pastilhas do atendimento', concluido: false },
        { id: '3-15', titulo: 'Rejunte na parede da cozinha', concluido: false },
        { id: '3-16', titulo: 'Rejunte no Gail da cozinha', concluido: false },
        { id: '3-17', titulo: 'Instalação de pedras de granito', concluido: false },
        { id: '3-18', titulo: 'Instalação de cantoneiras na loja', concluido: false },
        { id: '3-19', titulo: 'Adequação do portão', concluido: false },
        { id: '3-20', titulo: 'Limpeza e organização final', concluido: false }
    ] },
    { id: '4', titulo: 'Gesso, parede e forro', subitens: [
        { id: '4-1', titulo: 'Fechamento da parede da cozinha', concluido: false },
        { id: '4-2', titulo: 'Fechamento da parede do atendimento', concluido: false },
        { id: '4-3', titulo: 'Fechamento de forro da cozinha', concluido: false },
        { id: '4-4', titulo: 'Fechamento de forro do atendimento', concluido: false }
    ] },
    { id: '5', titulo: 'Hidráulica', subitens: [
        { id: '5-1', titulo: 'Instalação da tubulação de esgoto', concluido: false },
        { id: '5-2', titulo: 'Impermeabilização e revisão nos ralos', concluido: false },
        { id: '5-3', titulo: 'Instalação de ralos', concluido: false },
        { id: '5-4', titulo: 'Instalação da tubulação de dreno da exaustão', concluido: false },
        { id: '5-5', titulo: 'Instalação da tubulação de dreno do ar-condicionado', concluido: false },
        { id: '5-6', titulo: 'Instalação da tubulação de água fria', concluido: false },
        { id: '5-7', titulo: 'Instalação dos sifões e torneiras', concluido: false },
        { id: '5-8', titulo: 'Instalação das caixas de gordura', concluido: false }
    ] },
    { id: '6', titulo: 'Exaustão, ventilação e ar-condicionado', subitens: [
        { id: '6-1', titulo: 'Colocação da máquina de exaustão', concluido: false },
        { id: '6-2', titulo: 'Colocação da máquina de ventilação', concluido: false },
        { id: '6-3', titulo: 'Colocação da máquina de ar-condicionado e condensadora', concluido: false },
        { id: '6-4', titulo: 'Instalação do duto de exaustão da coifa', concluido: false },
        { id: '6-5', titulo: 'Instalação do duto de ventilação', concluido: false },
        { id: '6-6', titulo: 'Instalação de grelhas', concluido: false },
        { id: '6-7', titulo: 'Instalação da evaporadora', concluido: false },
        { id: '6-8', titulo: 'Instalação da coifa', concluido: false }
    ] },
    { id: '7', titulo: 'Sistema de combate ao incêndio', subitens: [
        { id: '7-1', titulo: 'Revisão dos tubos do SPK', concluido: false },
        { id: '7-2', titulo: 'Instalação dos bicos do SPK', concluido: false },
        { id: '7-3', titulo: 'Teste hidrostático de SPK', concluido: false }
    ] },
    { id: '8', titulo: 'Sistema de gás', subitens: [
        { id: '8-1', titulo: 'Instalação do regulador de pressão', concluido: false },
        { id: '8-2', titulo: 'Instalação da válvula solenóide com by-pass', concluido: false },
        { id: '8-3', titulo: 'Teste de estanqueidade de gás', concluido: false }
    ] },
    { id: '9', titulo: 'Elétrica', subitens: [
        { id: '9-1', titulo: 'Fixação do quadro QGBT', concluido: false },
        { id: '9-2', titulo: 'Instalação de calhas da cozinha', concluido: false },
        { id: '9-3', titulo: 'Instalação de calhas da área de atendimento', concluido: false },
        { id: '9-4', titulo: 'Infra Steck fritadeiras', concluido: false },
        { id: '9-5', titulo: 'Infra Steck banho-maria', concluido: false },
        { id: '9-6', titulo: 'Infra tomada microondas/liquidificador', concluido: false },
        { id: '9-7', titulo: 'Infra dados impressora cozinha', concluido: false },
        { id: '9-8', titulo: 'Infra tomadas do caixa', concluido: false },
        { id: '9-9', titulo: 'Infra tomada choppeira', concluido: false },
        { id: '9-10', titulo: 'Infra dados computador atendimento', concluido: false },
        { id: '9-11', titulo: 'Infra tomada máquina de suco', concluido: false },
        { id: '9-12', titulo: 'Infra tomada freezer', concluido: false },
        { id: '9-13', titulo: 'Infra de tomadas máquinas', concluido: false },
        { id: '9-14', titulo: 'Cabeamento Steck fritadeiras', concluido: false },
        { id: '9-15', titulo: 'Cabeamento Steck banho-maria', concluido: false },
        { id: '9-16', titulo: 'Cabeamento tomada microondas/liquidificador', concluido: false },
        { id: '9-17', titulo: 'Cabeamento dados impressora cozinha', concluido: false },
        { id: '9-18', titulo: 'Cabeamento tomadas do caixa', concluido: false },
        { id: '9-19', titulo: 'Cabeamento tomada choppeira', concluido: false },
        { id: '9-20', titulo: 'Cabeamento dados computador atendimento', concluido: false },
        { id: '9-21', titulo: 'Cabeamento tomada máquina de suco', concluido: false },
        { id: '9-22', titulo: 'Cabeamento tomada freezer', concluido: false },
        { id: '9-23', titulo: 'Cabeamento de tomada máquinas', concluido: false },
        { id: '9-24', titulo: 'Acabamento de pontos de tomadas', concluido: false },
        { id: '9-25', titulo: 'Identificação das tomadas e quadro', concluido: false },
        { id: '9-26', titulo: 'Colocação de rabicho do menu board, letreiro e chama senha', concluido: false },
        { id: '9-27', titulo: 'Colocação de rabicho da iluminação e iluminação de emergência', concluido: false },
        { id: '9-28', titulo: 'Instalação da iluminação de emergência', concluido: false },
        { id: '9-29', titulo: 'Instalação da iluminação da cozinha', concluido: false },
        { id: '9-30', titulo: 'Instalação da iluminação do atendimento', concluido: false },
        { id: '9-31', titulo: 'Instalação da iluminação da casa de máquinas', concluido: false },
        { id: '9-32', titulo: 'Conectorização do quadro', concluido: false },
        { id: '9-33', titulo: 'Instalação e conexão de cabo alimentador', concluido: false },
        { id: '9-34', titulo: 'Limpeza de quadro e finalização', concluido: false }
    ] },
    { id: '10', titulo: 'Acabamentos', subitens: [
        { id: '10-1', titulo: 'Preparação na parede vermelha', concluido: false },
        { id: '10-2', titulo: 'Pintura na parede vermelha do atendimento', concluido: false },
        { id: '10-3', titulo: 'Acabamento no teto da cozinha', concluido: false },
        { id: '10-4', titulo: 'Acabamento no teto do atendimento', concluido: false },
        { id: '10-5', titulo: 'Acabamento do azulejo da parede do estoque', concluido: false },
        { id: '10-6', titulo: 'Pintura no teto da cozinha', concluido: false },
        { id: '10-7', titulo: 'Pintura no teto do atendimento', concluido: false },
        { id: '10-8', titulo: 'Pintura no teto do estoque', concluido: false },
        { id: '10-9', titulo: 'Pintura da tubulação de água fria', concluido: false }
    ] }
];

export const sincronizarApoioDaObra = (currentData: ApoioEtapa[] | undefined): ApoioEtapa[] => {
    if (!currentData || currentData.length === 0) return JSON.parse(JSON.stringify(APOIO_TEMPLATE));

    return APOIO_TEMPLATE.map(templateEtapa => {
        const existingEtapa = currentData.find(e => e.id === templateEtapa.id);
        if (!existingEtapa) return JSON.parse(JSON.stringify(templateEtapa));

        const mergedSubitens = templateEtapa.subitens.map(templateItem => {
            const existingItem = existingEtapa.subitens?.find(i => i.id === templateItem.id);
            return existingItem ? { ...templateItem, concluido: existingItem.concluido } : templateItem;
        });

        return { ...existingEtapa, subitens: mergedSubitens };
    });
};

export interface Obra {
  id: string;
  empresaId: string;
  nome: string;
  status: 'Planejamento' | 'Em andamento' | 'Pausada' | 'Concluída' | 'Arquivada';
  endereco: string;
  cidade: string;
  estado: string;
  dataInicio: string;
  previsaoTermino: string;
  responsavel: string;
  descricao: string;
  progresso: number;
}

interface ObraStore {
  obras: Obra[];
  pendenciasPorObra: Record<string, Pendencia[]>;
  urgenciasPorObra: Record<string, Urgencia[]>;
  customServices: string[];
  addCustomService: (service: string) => void;
  ambientesPorObra: Record<string, Ambiente[]>;
  registrosPorAmbiente: Record<string, FotoVideo[]>;
  apoioPorObra: Record<string, ApoioEtapa[]>;
  documentosPorObra: Record<string, DocsObra>;
  addDocumento: (obraId: string, pastaId: string | undefined, documento: Documento) => void;
  deleteDocumento: (obraId: string, documentoId: string) => void;
  renameDocumento: (obraId: string, documentoId: string, novoNome: string) => void;
  addPasta: (obraId: string, pasta: Pasta) => void;
  deletePasta: (obraId: string, pastaId: string) => void;
  renamePasta: (obraId: string, pastaId: string, novoNome: string) => void;
  addObra: (obra: Obra) => void;
  addPendencia: (obraId: string, pendencia: Pendencia) => void;
  addUrgencia: (obraId: string, urgencia: Urgencia) => void;
  updateUrgencia: (obraId: string, urgencia: Urgencia) => void;
  deleteUrgencia: (obraId: string, urgenciaId: string) => void;
  addAtualizacaoUrgencia: (obraId: string, urgenciaId: string, atualizacao: Atualizacao) => void;
  iniciarUrgencia: (obraId: string, urgenciaId: string) => void;
  resolverUrgencia: (obraId: string, urgenciaId: string) => void;
  editPendencia: (obraId: string, pendencia: Pendencia) => void;
  deletePendencia: (obraId: string, pendenciaId: string) => void;
  togglePendenciaStatus: (obraId: string, pendenciaId: string) => void;
  addAmbientes: (obraId: string, ambientes: Ambiente[]) => void;
  addRegistros: (ambienteId: string, registros: FotoVideo[]) => void;
  deleteRegistro: (ambienteId: string, registroId: string) => void;
  addEtapa: (obraId: string, etapa: ApoioEtapa) => void;
  editEtapa: (obraId: string, etapaId: string, novoTitulo: string) => void;
  deleteEtapa: (obraId: string, etapaId: string) => void;
  addItem: (obraId: string, etapaId: string, item: ApoioItem) => void;
  editItem: (obraId: string, etapaId: string, itemId: string, novoTitulo: string) => void;
  deleteItem: (obraId: string, etapaId: string, itemId: string) => void;
  deleteObra: (obraId: string) => void;
  arquivarObra: (obraId: string) => void;
  restaurarObra: (obraId: string) => void;
  toggleApoioItem: (obraId: string, etapaId: string, itemId: string) => void;
  initApoio: (obraId: string, etapas: ApoioEtapa[]) => void;
  resetarEtapaApoio: (obraId: string, etapaId: string) => void;
  calcularProgressoObra: (obraId: string) => number;
  setEmpresaAtiva: (empresaId: string) => void;
  equipe: MembroEquipe[];
  adicionarMembro: (membro: MembroEquipe) => void;
  removerMembro: (membroId: string) => void;
  perfil: Perfil;
  empresas: Empresa[];
  preferencias: Preferencias;
  updatePerfil: (perfil: Perfil) => void;
  addEmpresa: (empresa: Empresa) => void;
  updatePreferencias: (preferencias: Preferencias) => void;
}

export const useObraStore = create<ObraStore>()(
  persist(
    (set) => ({
      obras: [
        {
          id: '1',
          empresaId: '1',
          nome: 'Shopping Conjunto Nacional',
          status: 'Em andamento',
          endereco: 'Brasília - DF',
          cidade: 'Brasília',
          estado: 'DF',
          dataInicio: '2026-05-12',
          previsaoTermino: '2026-12-31',
          responsavel: 'Stephanie Maciel',
          descricao: 'Obra de revitalização',
          progresso: 0,
        },
      ],
      equipe: [],
      adicionarMembro: (membro) => set((state) => ({ equipe: [...state.equipe, membro] })),
      removerMembro: (membroId) => set((state) => ({ equipe: state.equipe.filter(m => m.id !== membroId) })),
      perfil: { nome: 'Stephanie Maciel', email: 'steeh.engenharia@gmail.com', telefone: '', nascimento: '', cpf: '' },
      empresas: [{ id: '1', nome: 'A&R Engenharias', funcaoUsuario: 'Administrador', plano: 'Trial', isAtiva: true }],
      setEmpresaAtiva: (empresaId) => set((state) => ({
        empresas: state.empresas.map(e => ({ ...e, isAtiva: e.id === empresaId }))
      })),
      preferencias: {
        alertasObra: true,
        alertasMinhasTarefas: true,
        alertasChat: true,
        permissaoLocalizacao: true,
        permissaoCamera: true,
        salvarFotosAutomatico: true,
        horarioNasFotos: true,
        geolocalizacaoNasFotos: false,
        downloadAutomaticoImagens: { wifi: true, dados: false },
        downloadAutomaticoAudio: { wifi: true, dados: false },
        downloadAutomaticoVideo: { wifi: true, dados: false },
        downloadAutomaticoDoc: { wifi: true, dados: false },
      },
      updatePerfil: (perfil) => set({ perfil }),
      addEmpresa: (empresa) => set((state) => ({ empresas: [...state.empresas, empresa] })),
      updatePreferencias: (preferencias) => set({ preferencias }),
      customServices: [],
      addCustomService: (service) => set((state) => ({ customServices: [...state.customServices, service] })),
      pendenciasPorObra: {},
      urgenciasPorObra: {},
      ambientesPorObra: {},
      registrosPorAmbiente: {},
      apoioPorObra: {},
      documentosPorObra: {},
      addPasta: (obraId, pasta) => set((state) => {
        const obraDocs = state.documentosPorObra[obraId] || { pastas: [], arquivos: [] };
        return {
          documentosPorObra: {
            ...state.documentosPorObra,
            [obraId]: { ...obraDocs, pastas: [...obraDocs.pastas, pasta] }
          }
        };
      }),
      addDocumento: (obraId, pastaId, documento) => set((state) => {
        const obraDocs = state.documentosPorObra[obraId] || { pastas: [], arquivos: [] };
        const newDoc = { ...documento, pastaId };
        return {
          documentosPorObra: {
            ...state.documentosPorObra,
            [obraId]: { ...obraDocs, arquivos: [...obraDocs.arquivos, newDoc] }
          }
        };
      }),
      deletePasta: (obraId, pastaId) => set((state) => {
        const obraDocs = state.documentosPorObra[obraId] || { pastas: [], arquivos: [] };
        return {
          documentosPorObra: {
            ...state.documentosPorObra,
            [obraId]: { 
                pastas: obraDocs.pastas.filter(p => p.id !== pastaId),
                arquivos: obraDocs.arquivos.filter(d => d.pastaId !== pastaId)
            }
          }
        };
      }),
      deleteDocumento: (obraId, documentoId) => set((state) => {
        const obraDocs = state.documentosPorObra[obraId] || { pastas: [], arquivos: [] };
        return {
          documentosPorObra: {
            ...state.documentosPorObra,
            [obraId]: { ...obraDocs, arquivos: obraDocs.arquivos.filter(d => d.id !== documentoId) }
          }
        };
      }),
      renamePasta: (obraId, pastaId, novoNome) => set((state) => {
        const obraDocs = state.documentosPorObra[obraId] || { pastas: [], arquivos: [] };
        return {
          documentosPorObra: {
            ...state.documentosPorObra,
            [obraId]: { ...obraDocs, pastas: obraDocs.pastas.map(p => p.id === pastaId ? {...p, nome: novoNome} : p) }
          }
        };
      }),
      renameDocumento: (obraId, documentoId, novoNome) => set((state) => {
        const obraDocs = state.documentosPorObra[obraId] || { pastas: [], arquivos: [] };
        return {
          documentosPorObra: {
            ...state.documentosPorObra,
            [obraId]: { ...obraDocs, arquivos: obraDocs.arquivos.map(d => d.id === documentoId ? {...d, nome: novoNome} : d) }
          }
        };
      }),
      addObra: (obra) => set((state) => ({ obras: [...state.obras, obra] })),
      addPendencia: (obraId, pendencia) => set((state) => ({
        pendenciasPorObra: {
            ...state.pendenciasPorObra,
            [obraId]: [...(state.pendenciasPorObra[obraId] || []), pendencia]
        }
      })),
      addUrgencia: (obraId, urgencia) => set((state) => ({
        urgenciasPorObra: {
            ...state.urgenciasPorObra,
            [obraId]: [...(state.urgenciasPorObra[obraId] || []), urgencia]
        }
      })),
      updateUrgencia: (obraId, urgencia) => set((state) => ({
        urgenciasPorObra: {
            ...state.urgenciasPorObra,
            [obraId]: (state.urgenciasPorObra[obraId] || []).map(u => u.id === urgencia.id ? urgencia : u)
        }
      })),
      deleteUrgencia: (obraId, urgenciaId) => set((state) => ({
        urgenciasPorObra: {
            ...state.urgenciasPorObra,
            [obraId]: (state.urgenciasPorObra[obraId] || []).filter(u => u.id !== urgenciaId)
        }
      })),
      addAtualizacaoUrgencia: (obraId, urgenciaId, atualizacao) => set((state) => ({
        urgenciasPorObra: {
          ...state.urgenciasPorObra,
          [obraId]: (state.urgenciasPorObra[obraId] || []).map(u => u.id === urgenciaId ? 
              { ...u, atualizacoes: [...(u.atualizacoes || []), atualizacao], atualizadoEm: new Date().toISOString() } : u
          )
        }
      })),
      iniciarUrgencia: (obraId, urgenciaId) => set((state) => ({
        urgenciasPorObra: {
          ...state.urgenciasPorObra,
          [obraId]: (state.urgenciasPorObra[obraId] || []).map(u => u.id === urgenciaId ? 
              { ...u, status: 'em_andamento', atualizadoEm: new Date().toISOString(), atualizacoes: [...u.atualizacoes, {
                  id: crypto.randomUUID(),
                  comentario: 'Início da urgência',
                  criadoPor: 'Você',
                  criadoEm: new Date().toISOString()
              }] } : u
          )
        }
      })),
      resolverUrgencia: (obraId, urgenciaId) => set((state) => ({
        urgenciasPorObra: {
          ...state.urgenciasPorObra,
          [obraId]: (state.urgenciasPorObra[obraId] || []).map(u => u.id === urgenciaId ? 
              { ...u, status: 'resolvido', resolvidoEm: new Date().toISOString(), atualizadoEm: new Date().toISOString(), atualizacoes: [...u.atualizacoes, {
                  id: crypto.randomUUID(),
                  comentario: 'Urgência resolvida',
                  criadoPor: 'Você',
                  criadoEm: new Date().toISOString()
              }] } : u
          )
        }
      })),
      addAmbientes: (obraId, ambientes) => set((state) => ({
        ambientesPorObra: {
            ...state.ambientesPorObra,
            [obraId]: [...(state.ambientesPorObra[obraId] || []), ...ambientes]
        }
      })),
      addRegistros: (ambienteId, registros) => set((state) => ({
        registrosPorAmbiente: {
            ...state.registrosPorAmbiente,
            [ambienteId]: [...(state.registrosPorAmbiente[ambienteId] || []), ...registros]
        }
      })),
      deleteRegistro: (ambienteId, registroId) => set((state) => ({
        registrosPorAmbiente: {
            ...state.registrosPorAmbiente,
            [ambienteId]: (state.registrosPorAmbiente[ambienteId] || []).filter(r => r.id !== registroId)
        }
      })),
      addEtapa: (obraId, etapa) => set((state) => ({
        apoioPorObra: { ...state.apoioPorObra, [obraId]: [...(state.apoioPorObra[obraId] || []), etapa] }
      })),
      editEtapa: (obraId, etapaId, novoTitulo) => set((state) => ({
        apoioPorObra: { ...state.apoioPorObra, [obraId]: (state.apoioPorObra[obraId] || []).map(e => e.id === etapaId ? { ...e, titulo: novoTitulo } : e) }
      })),
      deleteEtapa: (obraId, etapaId) => set((state) => ({
        apoioPorObra: { ...state.apoioPorObra, [obraId]: (state.apoioPorObra[obraId] || []).filter(e => e.id !== etapaId) }
      })),
      addItem: (obraId, etapaId, item) => set((state) => ({
        apoioPorObra: { ...state.apoioPorObra, [obraId]: (state.apoioPorObra[obraId] || []).map(e => e.id === etapaId ? { ...e, subitens: [...(e.subitens || []), item] } : e) }
      })),
      editItem: (obraId, etapaId, itemId, novoTitulo) => set((state) => ({
        apoioPorObra: { ...state.apoioPorObra, [obraId]: (state.apoioPorObra[obraId] || []).map(e => e.id === etapaId ? { ...e, subitens: e.subitens.map(i => i.id === itemId ? { ...i, titulo: novoTitulo } : i) } : e) }
      })),
      deleteObra: (obraId) => set((state) => {
          const newPendencias = { ...state.pendenciasPorObra }; delete newPendencias[obraId];
          const newAmbientes = { ...state.ambientesPorObra }; delete newAmbientes[obraId];
          const newApoio = { ...state.apoioPorObra }; delete newApoio[obraId];
          const newDocumentos = { ...state.documentosPorObra }; delete newDocumentos[obraId];
          
          return {
            obras: state.obras.filter(o => o.id !== obraId),
            pendenciasPorObra: newPendencias,
            ambientesPorObra: newAmbientes,
            apoioPorObra: newApoio,
            documentosPorObra: newDocumentos,
          };
      }),
      arquivarObra: (obraId) => set((state) => ({
        obras: state.obras.map(o => o.id === obraId ? { ...o, status: 'Arquivada' } : o),
      })),
      restaurarObra: (obraId) => set((state) => ({
        obras: state.obras.map(o => o.id === obraId ? { ...o, status: 'Em andamento' } : o),
      })),
      calcularProgressoObra: (obraId) => {
          const state = useObraStore.getState();
          const etapas = state.apoioPorObra[obraId] || [];
          const allItems = etapas.flatMap(e => e.subitens || []);
          if (allItems.length === 0) return 0;
          const completedItems = allItems.filter(i => i.concluido);
          return Math.round((completedItems.length / allItems.length) * 100);
      },
      toggleApoioItem: (obraId, etapaId, itemId) => set((state) => {
          const newApoioPorObra = { ...state.apoioPorObra, [obraId]: (state.apoioPorObra[obraId] || []).map(e => e.id === etapaId ? { ...e, subitens: e.subitens.map(i => i.id === itemId ? { ...i, concluido: !i.concluido, dataConclusao: !i.concluido ? new Date().toISOString() : undefined } : i) } : e) };
          
          const etapas = newApoioPorObra[obraId] || [];
          const allItems = etapas.flatMap(e => e.subitens || []);
          const completedItems = allItems.filter(i => i.concluido);
          const progress = allItems.length === 0 ? 0 : Math.round((completedItems.length / allItems.length) * 100);

          const newObras = state.obras.map(o => {
              if (o.id === obraId && o.status !== 'Arquivada') {
                  const newStatus = progress === 100 ? 'Concluída' : 'Em andamento';
                  return { ...o, status: newStatus, progresso: progress };
              }
              if (o.id === obraId) {
                  return { ...o, progresso: progress };
              }
              return o;
          });

          return {
              apoioPorObra: newApoioPorObra,
              obras: newObras
          };
      }),
      initApoio: (obraId, etapas) => set((state) => ({
        apoioPorObra: { ...state.apoioPorObra, [obraId]: etapas }
      })),
      resetarEtapaApoio: (obraId, etapaId) => set((state) => {
          const obraApoio = state.apoioPorObra[obraId] || [];
          const etapaTemplate = APOIO_TEMPLATE.find(e => e.id === etapaId);
          if (!etapaTemplate) return state;
          return {
              apoioPorObra: {
                  ...state.apoioPorObra,
                  [obraId]: obraApoio.map(e => e.id === etapaId ? JSON.parse(JSON.stringify(etapaTemplate)) : e)
              }
          };
      }),
      editPendencia: (obraId, pendencia) => set((state) => ({
        pendenciasPorObra: {
            ...state.pendenciasPorObra,
            [obraId]: (state.pendenciasPorObra[obraId] || []).map(p => p.id === pendencia.id ? pendencia : p)
        }
      })),
      deletePendencia: (obraId, pendenciaId) => set((state) => ({
        pendenciasPorObra: {
            ...state.pendenciasPorObra,
            [obraId]: (state.pendenciasPorObra[obraId] || []).filter(p => p.id !== pendenciaId)
        }
      })),
      togglePendenciaStatus: (obraId, pendenciaId) => set((state) => ({
        pendenciasPorObra: {
            ...state.pendenciasPorObra,
            [obraId]: (state.pendenciasPorObra[obraId] || []).map(p => 
              p.id === pendenciaId ? { ...p, status: p.status === 'Pendente' ? 'Concluído' : 'Pendente' } : p
            )
        }
      })),
    }),
    {
      name: 'obras-storage-v4',
      version: 4, 
    }
  )
);
