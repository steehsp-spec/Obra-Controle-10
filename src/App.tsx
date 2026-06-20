/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import Inicio from './pages/Inicio';
import Obras from './pages/Obras';
import Tarefas from './pages/Tarefas';
import Toq from './pages/Toq';
import ChatToq from './pages/ChatToq';
import Mais from './pages/Mais';
import AdicionarObra from './pages/stubs/AdicionarObra';
import AdicionarTarefa from './pages/stubs/AdicionarTarefa';
import AdicionarAmbiente from './pages/stubs/AdicionarAmbiente';
import AmbienteDetalhes from './pages/stubs/AmbienteDetalhes';
import ApoioEtapa from './pages/stubs/ApoioEtapa';
import Galeria from './pages/stubs/Galeria';
import ObraDetalhes from './pages/stubs/ObraDetalhes';
import Urgencias from './pages/stubs/Urgencias';
import AdicionarUrgencia from './pages/AdicionarUrgencia';
import UrgenciaDetalhes from './pages/UrgenciaDetalhes';
import Pendencias from './pages/stubs/Pendencias';
import EnviarConvite from './pages/EnviarConvite';
import MinhaEquipe from './pages/MinhaEquipe';
import DetalhesMembro from './pages/stubs/DetalhesMembro';
import Empresas from './pages/Empresas';
import Plano from './pages/stubs/Plano';
import Perfil from './pages/Perfil';
import Relatorio from './pages/Relatorio';
import Preferencias from './pages/Preferencias';
import ArmazenamentoChat from './pages/ArmazenamentoChat';
import Suporte from './pages/Suporte';

function Layout() {
  const location = useLocation();
  const isInternalWorkPage = location.pathname.startsWith('/obras/') && location.pathname !== '/obras';
  const isAdicionarObraPage = location.pathname === '/obras/adicionar';
  const isChatPage = location.pathname.startsWith('/toq/') && location.pathname !== '/toq';
  const isMaisSubpage = location.pathname.startsWith('/mais/') && location.pathname !== '/mais';
  const isUrgenciasPage = location.pathname === '/urgencias';
  const isUrgenciaDetalhesPage = location.pathname.startsWith('/urgencias/') && location.pathname !== '/urgencias/adicionar';

  return (
    <div className="min-h-screen bg-surface">
      <Outlet />
      {!isInternalWorkPage && !isAdicionarObraPage && !isChatPage && !isUrgenciasPage && !isUrgenciaDetalhesPage && !isMaisSubpage && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/inicio" replace />} />
          <Route path="inicio" element={<Inicio />} />
          <Route path="obras" element={<Obras />} />
          <Route path="obras/adicionar" element={<AdicionarObra />} />
          <Route path="obras/:obraId" element={<ObraDetalhes />} />
          <Route path="obras/:obraId/adicionar-ambiente" element={<AdicionarAmbiente />} />
          <Route path="obras/:obraId/ambiente/:ambienteId" element={<AmbienteDetalhes />} />
          <Route path="obras/:obraId/apoio/:etapa" element={<ApoioEtapa />} />
          <Route path="tarefas" element={<Tarefas />} />
          <Route path="tarefas/adicionar" element={<AdicionarTarefa />} />
          <Route path="urgencias/adicionar" element={<AdicionarUrgencia />} />
          <Route path="urgencias" element={<Urgencias />} />
          <Route path="urgencias/:urgenciaId" element={<UrgenciaDetalhes />} />
          <Route path="pendencias" element={<Pendencias />} />
          <Route path="galeria" element={<Galeria />} />
          <Route path="mais/perfil" element={<Perfil />} />
          <Route path="mais/minha-equipe" element={<MinhaEquipe />} />
          <Route path="equipe/convidar" element={<EnviarConvite />} />
          <Route path="mais/empresas" element={<Empresas />} />
          <Route path="mais/plano" element={<Plano />} />
          <Route path="mais/relatorio" element={<Relatorio />} />
          <Route path="mais/preferencias" element={<Preferencias />} />
          <Route path="mais/armazenamento-chat" element={<ArmazenamentoChat />} />
          <Route path="mais/suporte" element={<Suporte />} />
          <Route path="toq" element={<Toq />} />
          <Route path="toq/:conversaId" element={<ChatToq />} />
          <Route path="mais" element={<Mais />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

