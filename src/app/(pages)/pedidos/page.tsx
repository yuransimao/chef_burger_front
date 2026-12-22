import type { Metadata } from 'next'
import { RequerLogin } from '@/components'
import { MeusPedidos } from './_components/meusPedidos'

export const metadata: Metadata = { title: 'Pedidos' }

export default function Pedidos() {
  return (
    <RequerLogin>
      <MeusPedidos />
    </RequerLogin>
  )
}
