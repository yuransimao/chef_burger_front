import type { Metadata } from 'next'
import { QuadroPedidos } from '@/features/pedidos'
import { PaginaGestao } from './_components/paginaGestao'

export const metadata: Metadata = { title: 'Pedidos' }

export default function PaginaPedidos() {
  return (
    <PaginaGestao titulo="Pedidos">
      <QuadroPedidos />
    </PaginaGestao>
  )
}
