'use client'

import Link from 'next/link'
import axios from 'axios'
import { ArrowLeft, Heart, SearchX, ShoppingCart } from 'lucide-react'
import {
  ACarregar, Aviso, BotaoPrincipal, Button, ErroAoCarregar, Imagem,
} from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { FormatCurrency } from '@/shared/utils/formatCurrency'
import { useAcoesProduto } from '../hooks/useAcoesProduto'
import { useProduto } from '../hooks/useProdutos'
import type { Produto } from '../types/produto'
import { ProdutosEmDestaque } from './produtosEmDestaque'

function Ficha({ produto }: { produto: Produto }) {
  const { nome, descricao, disponivel, imageUrl, preco, categoria } = produto
  const { favorito, alternarFavorito, adicionar } = useAcoesProduto(produto)

  return (
    <article className="space-y-6">
      <div
        className={cn(
          'relative h-64 overflow-hidden rounded-2xl md:h-96',
          !disponivel && 'opacity-50',
        )}
      >
        <Imagem src={imageUrl} alt={nome} sizes="(min-width: 1024px) 60vw, 100vw" />
      </div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{categoria.nome}</p>
          <h1 className="text-2xl font-bold">{nome}</h1>
        </div>
        <p className="text-2xl font-bold">{FormatCurrency(preco)}</p>
      </div>
      {descricao && <p className="leading-relaxed text-muted-foreground">{descricao}</p>}
      <div className="flex flex-wrap items-center gap-3">
        {disponivel ? (
          <BotaoPrincipal size="lg" onClick={adicionar}>
            <ShoppingCart aria-hidden />
            Adicionar ao carrinho
          </BotaoPrincipal>
        ) : (
          <p className="font-semibold text-destaque">Indisponível</p>
        )}
        <Button size="lg" variant="outline" aria-pressed={favorito} onClick={alternarFavorito}>
          <Heart aria-hidden className={cn(favorito && 'fill-red-500 text-red-500')} />
          Favorito
        </Button>
      </div>
    </article>
  )
}

function Conteudo({ id }: { id: number }) {
  const { data: produto, error, isPending, refetch } = useProduto(id)

  if (isPending) return <ACarregar texto="A carregar o produto..." />
  if (axios.isAxiosError(error) && [400, 404].includes(error.response?.status ?? 0)) {
    return <Aviso icon={SearchX} titulo="Este produto não está no menu" />
  }
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />
  return <Ficha produto={produto} />
}

export function DetalheProduto({ id }: { id: number }) {
  return (
    <div className="space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} aria-hidden />
        Voltar ao menu
      </Link>
      <Conteudo id={id} />
      <ProdutosEmDestaque excepto={id} />
    </div>
  )
}
