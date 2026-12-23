import type { Metadata } from 'next'
import { ReservasEquipa } from '@/features/reservas'
import { PaginaGestao } from '../_components/paginaGestao'

export const metadata: Metadata = { title: 'Reservas' }

export default function PaginaReservas() {
  return (
    <PaginaGestao titulo="Reservas">
      <ReservasEquipa />
    </PaginaGestao>
  )
}
