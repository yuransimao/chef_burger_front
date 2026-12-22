import type { PaginatedResponse } from '@/shared/types/paginacao'

export interface Notificacao {
  id: number
  tipo: 'PEDIDO' | 'RESERVA' | 'FAVORITO'
  titulo: string
  texto: string
  destino: string
  criadaEm: string
  lidaEm: string | null
}

export type EstadoLeitura = 'todas' | 'nao-lidas' | 'lidas'

export interface ListaNotificacoes extends PaginatedResponse<Notificacao> {
  /** Total por ler, qualquer que seja o filtro. */
  porLer: number
}
