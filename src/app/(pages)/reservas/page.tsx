import type { Metadata } from 'next'
import { RequerLogin } from '@/components'
import { MinhasReservas } from './_components/minhasReservas'

export const metadata: Metadata = { title: 'Reservas' }

export default function Reservas() {
  return (
    <RequerLogin>
      <MinhasReservas />
    </RequerLogin>
  )
}
