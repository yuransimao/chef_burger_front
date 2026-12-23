import type { Metadata } from 'next'
import { GestaoProdutos } from '@/features/cardapio'
import { PaginaGestao } from '../_components/paginaGestao'

export const metadata: Metadata = { title: 'Produtos' }

export default function PaginaProdutos() {
  return (
    <PaginaGestao titulo="Produtos" soGestor>
      <GestaoProdutos />
    </PaginaGestao>
  )
}
