import type { Aparencia } from '@/shared/components'
import type { StatusReserva } from '../types/reserva'

export const ESTADO_RESERVA: Record<StatusReserva, Aparencia> = {
  ATIVA: { texto: 'Activa', cor: 'bg-green-100 text-green-800' },
  CANCELADA: { texto: 'Cancelada', cor: 'bg-red-100 text-red-800' },
  FINALIZADA: { texto: 'Finalizada', cor: 'bg-gray-100 text-gray-800' },
}
