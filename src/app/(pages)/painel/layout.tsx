import type { Metadata } from 'next'
import { RequerLogin } from '@/components'
import { NavPainel } from './_components/navPainel'

export const metadata: Metadata = { title: 'Painel' }

export default function LayoutPainel({ children }: { children: React.ReactNode }) {
  return (
    <RequerLogin papeis={['FUNCIONARIO', 'GESTOR']}>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Painel</h1>
        <NavPainel />
        {children}
      </div>
    </RequerLogin>
  )
}
