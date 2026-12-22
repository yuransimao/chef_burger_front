import type { StatusPedido } from './order.interface'
import type { StatusReserva } from './reserva.interface'

export interface Resumo {
  dias: number
  vendas: number
  tempoMedioMinutos: number | null
  pedidosPorEstado: Partial<Record<StatusPedido, number>>
  reservasPorEstado: Partial<Record<StatusReserva, number>>
  porDia: { dia: string; pedidos: number; total: number }[]
  maisVendidos: { nome: string; quantidade: number }[]
}
