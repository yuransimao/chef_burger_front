import type { Metadata } from 'next'
import { RequerLogin } from '@/features/auth'
import { MinhasReservas } from '@/features/reservas'

export const metadata: Metadata = { title: 'Reservas' }

export default function Reservas() {
  return (
    <RequerLogin>
      <MinhasReservas />
    </RequerLogin>
  )
}
