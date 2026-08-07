import {
  ArrowDownCircle,
  ArrowUpCircle,
  BarChart3,
  CalendarCheck,
  CreditCard,
  FileText,
  Landmark,
  LayoutDashboard,
  Settings,
  Target,
  TrendingUp,
  User,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

import { ROUTES } from './paths'

export interface NavigationItem {
  icon: LucideIcon
  label: string
  path: string
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: ROUTES.dashboard },
  { icon: ArrowDownCircle, label: 'Entradas', path: ROUTES.entradas },
  { icon: ArrowUpCircle, label: 'Saídas', path: ROUTES.saidas },
  { icon: Wallet, label: 'Contas', path: ROUTES.contas },
  { icon: CreditCard, label: 'Cartões', path: ROUTES.cartoes },
  { icon: Target, label: 'Metas', path: ROUTES.metas },
  { icon: CalendarCheck, label: 'Planejamento', path: ROUTES.planejamento },
  { icon: BarChart3, label: 'Relatórios', path: ROUTES.relatorios },
  { icon: Landmark, label: 'Patrimônio', path: ROUTES.patrimonio },
  { icon: TrendingUp, label: 'Investimentos', path: ROUTES.investimentos },
  { icon: FileText, label: 'Documentos', path: ROUTES.documentos },
  { icon: Settings, label: 'Configurações', path: ROUTES.configuracoes },
  { icon: User, label: 'Perfil', path: ROUTES.perfil },
]

export function getNavigationItem(pathname: string): NavigationItem {
  return NAVIGATION_ITEMS.find((item) => item.path === pathname) ?? NAVIGATION_ITEMS[0]
}
