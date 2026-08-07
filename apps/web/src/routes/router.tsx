import { createHashRouter } from 'react-router-dom'

import { AppLayout } from '@/layouts/AppLayout'
import {
  CartoesPage,
  ConfiguracoesPage,
  ContasPage,
  DashboardPage,
  DocumentosPage,
  EntradasPage,
  InvestimentosPage,
  MetasPage,
  NotFoundPage,
  PatrimonioPage,
  PerfilPage,
  PlanejamentoPage,
  RelatoriosPage,
  SaidasPage,
  UnderDevelopmentPage,
} from '@/pages'

import { ROUTES } from './paths'

export const router = createHashRouter([
  {
    path: ROUTES.dashboard,
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'entradas', element: <EntradasPage /> },
      { path: 'saidas', element: <SaidasPage /> },
      { path: 'contas', element: <ContasPage /> },
      { path: 'cartoes', element: <CartoesPage /> },
      { path: 'metas', element: <MetasPage /> },
      { path: 'planejamento', element: <PlanejamentoPage /> },
      { path: 'relatorios', element: <RelatoriosPage /> },
      { path: 'patrimonio', element: <PatrimonioPage /> },
      { path: 'investimentos', element: <InvestimentosPage /> },
      { path: 'documentos', element: <DocumentosPage /> },
      { path: 'configuracoes', element: <ConfiguracoesPage /> },
      { path: 'perfil', element: <PerfilPage /> },
      { path: 'em-desenvolvimento', element: <UnderDevelopmentPage /> },
      { path: ROUTES.notFound, element: <NotFoundPage /> },
    ],
  },
])
