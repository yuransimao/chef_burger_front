import type { Metadata } from 'next'
import { RequerLogin } from '@/features/auth'
import { Perfil } from '@/features/perfil'

export const metadata: Metadata = { title: 'Perfil' }

export default function PaginaPerfil() {
  return (
    <RequerLogin>
      <Perfil />
    </RequerLogin>
  )
}
