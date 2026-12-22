import type { Metadata } from 'next'
import { RequerLogin } from '@/components'
import { Perfil } from './_components/perfil'

export const metadata: Metadata = { title: 'Perfil' }

export default function PaginaPerfil() {
  return (
    <RequerLogin>
      <Perfil />
    </RequerLogin>
  )
}
