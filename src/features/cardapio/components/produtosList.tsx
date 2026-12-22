'use client'

import { useState } from 'react'
import { Frown } from 'lucide-react'
import { ACarregar, Aviso, ErroAoCarregar, Paginacao } from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { useProdutos } from '../hooks/useProdutos'
import type { ProdutoFilters } from '../types/produto'
import { ProductItem } from './productItem'

/** Ao mudar os filtros, mudar também a `key`, para voltar à primeira página. */
export function ProdutosList({ filters }: { filters: ProdutoFilters }) {
  const [page, setPage] = useState(1)
  const { data, error, isPending, isPlaceholderData, refetch } = useProdutos(page, filters)

  if (isPending) return <ACarregar texto="A carregar produtos..." />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />
  if (data.data.length === 0) return <Aviso icon={Frown} titulo="Nenhum produto encontrado" />

  function mudarPagina(pagina: number) {
    setPage(pagina)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={cn('transition-opacity', isPlaceholderData && 'opacity-50')}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        {data.data.map((produto) => (
          <ProductItem key={produto.id} produto={produto} />
        ))}
      </div>
      <Paginacao pagination={data.pagination} onMudar={mudarPagina} />
    </div>
  )
}
