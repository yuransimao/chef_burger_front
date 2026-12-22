import type { Metadata } from 'next'
import { RequerLogin } from '@/components'
import { MeusFavoritos } from './_components/meusFavoritos'

export const metadata: Metadata = { title: 'Favoritos' }

export default function Favoritos() {
  return (
    <RequerLogin>
      <MeusFavoritos />
    </RequerLogin>
  )
}
