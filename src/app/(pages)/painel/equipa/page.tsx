import type { Metadata } from 'next'
import { GestaoEquipa } from '@/features/equipa'
import { PaginaGestao } from '../_components/paginaGestao'

export const metadata: Metadata = { title: 'Equipa' }

export default function PaginaEquipa() {
  return (
    <PaginaGestao titulo="Equipa" soGestor>
      <GestaoEquipa />
    </PaginaGestao>
  )
}
