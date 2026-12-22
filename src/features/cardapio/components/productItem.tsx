'use client'

import { Heart, SquarePlus } from 'lucide-react'
import { useAbrirModal, useAuth } from '@/features/auth'
import { adicionarAoCarrinho } from '@/features/carrinho'
import { Imagem } from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { FormatCurrency } from '@/shared/utils/formatCurrency'
import { useAppDispatch } from '@/store/hooks'
import { useFavoritos } from '../hooks/useFavoritos'
import type { Produto } from '../types/produto'

export function ProductItem({ produto }: { produto: Produto }) {
  const { id, nome, descricao, disponivel, imageUrl, preco } = produto
  const dispatch = useAppDispatch()
  const { cliente } = useAuth()
  const abrirModal = useAbrirModal()

  const { ids: favoritos, alternar } = useFavoritos()
  const favorito = favoritos.includes(id)

  function adicionar() {
    if (cliente) dispatch(adicionarAoCarrinho({ id, nome, preco }))
    else abrirModal('login')
  }

  return (
    <article className="relative flex flex-col rounded-lg border p-3 shadow-sm md:p-4">
      <div className={cn('relative h-36 overflow-hidden rounded-lg', !disponivel && 'opacity-50')}>
        <Imagem src={imageUrl} alt={nome} sizes="(min-width: 768px) 25vw, 50vw" />
      </div>
      <button
        type="button"
        aria-pressed={favorito}
        aria-label={`${nome} nos favoritos`}
        onClick={() => (cliente ? alternar(id) : abrirModal('login'))}
        className="absolute top-5 right-5 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
      >
        <Heart size={16} className={cn(favorito && 'fill-red-500 text-red-500')} />
      </button>
      <div className="flex flex-1 flex-col gap-2 pt-4">
        <h3 className="text-sm font-semibold">{nome}</h3>
        <p className="line-clamp-2 text-xs text-muted-foreground">{descricao}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-sm font-bold">{FormatCurrency(preco)}</span>
          {disponivel ? (
            <button
              type="button"
              onClick={adicionar}
              aria-label={`Adicionar ${nome} ao carrinho`}
              className="rounded bg-red-600 p-2 text-white transition-colors hover:bg-red-700"
            >
              <SquarePlus size={18} />
            </button>
          ) : (
            <span className="text-xs text-destaque">Indisponível</span>
          )}
        </div>
      </div>
    </article>
  )
}
