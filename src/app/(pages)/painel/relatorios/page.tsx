import type { Metadata } from 'next'
import { PainelRelatorios } from '@/features/relatorios'
import { PaginaGestao } from '../_components/paginaGestao'

export const metadata: Metadata = { title: 'Relatórios' }

export default function PaginaRelatorios() {
  return (
    <PaginaGestao titulo="Relatórios" soGestor>
      <PainelRelatorios />
    </PaginaGestao>
  )
}
