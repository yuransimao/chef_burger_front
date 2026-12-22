import type { Metadata } from 'next'
import { RequerLogin } from '@/features/auth'
import { MeusPedidos } from '@/features/pedidos'

export const metadata: Metadata = { title: 'Pedidos' }

export default function Pedidos() {
  return (
    <RequerLogin>
      <MeusPedidos />
    </RequerLogin>
  )
}
