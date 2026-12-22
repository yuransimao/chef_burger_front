import { startOfDay, subDays } from 'date-fns'
import type { Pedido, StatusPedido } from '@/interface/order.interface'

export type FiltroEstado = StatusPedido | 'todos'
export type FiltroData = 'todos' | 'hoje' | 'semana' | 'mes'

const DIAS = { hoje: 0, semana: 7, mes: 30 }

export function filtrarPedidos(pedidos: Pedido[], estado: FiltroEstado, data: FiltroData) {
  const inicio = data === 'todos' ? null : subDays(startOfDay(new Date()), DIAS[data])
  return pedidos.filter(
    (pedido) =>
      (estado === 'todos' || pedido.status === estado) &&
      (!inicio || new Date(pedido.dataHora) >= inicio),
  )
}
