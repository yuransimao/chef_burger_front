import { RequerLogin } from '@/features/auth'

interface PaginaGestaoProps {
  titulo: string
  /** Fechada aos funcionários. */
  soGestor?: boolean
  children: React.ReactNode
}

export function PaginaGestao({ titulo, soGestor, children }: PaginaGestaoProps) {
  return (
    <RequerLogin papeis={soGestor ? ['GESTOR'] : ['FUNCIONARIO', 'GESTOR']}>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">{titulo}</h1>
        {children}
      </div>
    </RequerLogin>
  )
}
