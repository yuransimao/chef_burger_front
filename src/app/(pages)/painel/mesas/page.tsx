import type { Metadata } from 'next'
import { GestaoMesas } from '@/features/mesas'
import { PaginaGestao } from '../_components/paginaGestao'

export const metadata: Metadata = { title: 'Mesas' }

export default function PaginaMesas() {
  return (
    <PaginaGestao titulo="Mesas" soGestor>
      <GestaoMesas />
    </PaginaGestao>
  )
}
