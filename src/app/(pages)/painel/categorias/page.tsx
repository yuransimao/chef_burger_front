import type { Metadata } from 'next'
import { GestaoCategorias } from '@/features/cardapio'
import { PaginaGestao } from '../_components/paginaGestao'

export const metadata: Metadata = { title: 'Categorias' }

export default function PaginaCategorias() {
  return (
    <PaginaGestao titulo="Categorias" soGestor>
      <GestaoCategorias />
    </PaginaGestao>
  )
}
