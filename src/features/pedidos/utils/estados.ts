import type { Aparencia } from '@/shared/components'
import type { StatusPedido } from '../types/pedido'

export const ESTADO_PEDIDO: Record<StatusPedido, Aparencia> = {
  PENDENTE: { texto: 'Pendente', cor: 'bg-yellow-100 text-yellow-800' },
  EM_PREPARO: { texto: 'Em preparo', cor: 'bg-blue-100 text-blue-800' },
  PRONTO: { texto: 'Pronto', cor: 'bg-green-100 text-green-800' },
  ENTREGUE: { texto: 'Entregue', cor: 'bg-gray-100 text-gray-800' },
  CANCELADO: { texto: 'Cancelado', cor: 'bg-red-100 text-red-800' },
}
