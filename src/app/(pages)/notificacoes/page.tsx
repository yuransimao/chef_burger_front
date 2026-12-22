import type { Metadata } from 'next'
import { RequerLogin } from '@/features/auth'
import { MinhasNotificacoes } from '@/features/notificacoes'

export const metadata: Metadata = { title: 'Notificações' }

export default function Notificacoes() {
  return (
    <RequerLogin>
      <MinhasNotificacoes />
    </RequerLogin>
  )
}
