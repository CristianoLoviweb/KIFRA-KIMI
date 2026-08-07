/**
 * Catálogo oficial de eventos da plataforma KIFRA.
 * Fonte documental: docs/15_EVENTOS_DO_SISTEMA.md.
 * Nomenclatura obrigatória: modulo.acao (docs/15 §18).
 */

export const AUTH_EVENTS = [
  'usuario.criado',
  'usuario.ativado',
  'usuario.login',
  'usuario.logout',
  'usuario.senha.alterada',
  'usuario.email.alterado',
  'usuario.perfil.atualizado',
] as const

export const FINANCE_EVENTS = [
  'receita.criada',
  'receita.editada',
  'receita.excluida',
  'despesa.criada',
  'despesa.editada',
  'despesa.excluida',
  'transferencia.criada',
  'conta.criada',
  'conta.editada',
  'conta.excluida',
  'cartao.criado',
  'cartao.editado',
  'cartao.excluido',
] as const

export const PLANNING_EVENTS = [
  'planejamento.criado',
  'planejamento.atualizado',
  'rateio.gerado',
  'previsao.saldo.atualizada',
] as const

export const GOAL_EVENTS = [
  'meta.criada',
  'meta.editada',
  'meta.concluida',
  'meta.cancelada',
  'meta.progresso.atualizado',
] as const

export const PATRIMONY_EVENTS = [
  'patrimonio.criado',
  'patrimonio.editado',
  'patrimonio.excluido',
  'patrimonio.avaliado',
] as const

export const INVESTMENT_EVENTS = [
  'investimento.criado',
  'investimento.editado',
  'investimento.resgatado',
  'investimento.rendimento.atualizado',
] as const

export const DOCUMENT_EVENTS = [
  'documento.enviado',
  'documento.processado',
  'documento.excluido',
  'ocr.executado',
  'nota_fiscal.lida',
] as const

export const FISCAL_EVENTS = ['imposto.identificado', 'tributo.calculado', 'relatorio.tributario.gerado'] as const

export const INTELLIGENCE_EVENTS = [
  'insight.gerado',
  'recomendacao.gerada',
  'planejamento.sugerido',
  'alerta.financeiro',
  'previsao.gerada',
  'comportamento.identificado',
] as const

export const SUBSCRIPTION_EVENTS = [
  'assinatura.criada',
  'assinatura.renovada',
  'assinatura.cancelada',
  'plano.alterado',
] as const

export const ADMINISTRATION_EVENTS = [
  'usuario.bloqueado',
  'usuario.desbloqueado',
  'configuracao.alterada',
  'permissao.alterada',
] as const

export const SYSTEM_EVENTS = [
  'backup.executado',
  'sincronizacao.executada',
  'notificacao.enviada',
  'erro.registrado',
  'auditoria.registrada',
  'dashboard.atualizado',
] as const

/** União de todos os eventos oficiais da plataforma. */
export const SYSTEM_EVENT_NAMES = [
  ...AUTH_EVENTS,
  ...FINANCE_EVENTS,
  ...PLANNING_EVENTS,
  ...GOAL_EVENTS,
  ...PATRIMONY_EVENTS,
  ...INVESTMENT_EVENTS,
  ...DOCUMENT_EVENTS,
  ...FISCAL_EVENTS,
  ...INTELLIGENCE_EVENTS,
  ...SUBSCRIPTION_EVENTS,
  ...ADMINISTRATION_EVENTS,
  ...SYSTEM_EVENTS,
] as const

export type SystemEventName = (typeof SYSTEM_EVENT_NAMES)[number]
