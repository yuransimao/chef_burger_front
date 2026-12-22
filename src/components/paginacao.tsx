import type { PaginatedResponse } from '@/interface/produto.interface'
import { Button } from './ui'

interface PaginacaoProps {
  pagination: PaginatedResponse<unknown>['pagination']
  onMudar: (pagina: number) => void
}

export function Paginacao({ pagination, onMudar }: PaginacaoProps) {
  const { page, totalPages, hasPrev, hasNext } = pagination
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Páginas" className="mt-8 flex items-center justify-center gap-4 text-sm">
      <Button variant="outline" disabled={!hasPrev} onClick={() => onMudar(page - 1)}>
        Anterior
      </Button>
      <span>
        Página {page} de {totalPages}
      </span>
      <Button variant="outline" disabled={!hasNext} onClick={() => onMudar(page + 1)}>
        Próximo
      </Button>
    </nav>
  )
}
