import { addMinutes } from 'date-fns'
import type { Reserva } from '@/interface/reserva.interface'

export const aindaNaoComecou = (reserva: Reserva) => new Date(reserva.dataHora) > new Date()

/** A reserva que está a decorrer agora, se houver. */
export function reservaEmCurso(reservas: Reserva[] = []) {
  const agora = new Date()
  return reservas.find((reserva) => {
    const inicio = new Date(reserva.dataHora)
    return (
      reserva.status === 'ATIVA' && inicio <= agora && agora < addMinutes(inicio, reserva.duracao)
    )
  })
}
