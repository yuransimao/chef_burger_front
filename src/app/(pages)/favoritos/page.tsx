import type { Metadata } from 'next'
import { RequerLogin } from '@/features/auth'
import { MeusFavoritos } from '@/features/cardapio'

export const metadata: Metadata = { title: 'Favoritos' }

export default function Favoritos() {
  return (
    <RequerLogin>
      <MeusFavoritos />
    </RequerLogin>
  )
}
