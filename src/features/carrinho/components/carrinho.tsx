'use client'

import { Frown, Minus, Plus, Trash2 } from 'lucide-react'
import {
  BotaoPrincipal, Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle,
} from '@/shared/components'
import { abrirModal, fecharModal } from '@/shared/store/modalSlice'
import { FormatCurrency } from '@/shared/utils/formatCurrency'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { useCarrinho } from '../hooks/useCarrinho'
import {
  decrementarQuantidade, incrementarQuantidade, QUANTIDADE_MAXIMA, removerDoCarrinho,
} from '../store/carrinhoSlice'
import type { ItemCarrinho } from '../types/carrinho'

function Linha({ item }: { item: ItemCarrinho }) {
  const dispatch = useAppDispatch()
  const { id, produto, quantidade } = item

  return (
    <li className="space-y-2 border-b pb-3 text-xs">
      <div className="flex justify-between gap-2">
        <span className="font-medium">{produto.nome}</span>
        <span className="shrink-0">{FormatCurrency(Number(produto.preco) * quantidade)}</span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground">
          {quantidade} x {FormatCurrency(produto.preco)}
        </span>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="secondary"
            className="size-7"
            aria-label={`Tirar um ${produto.nome}`}
            onClick={() => dispatch(decrementarQuantidade(id))}
          >
            <Minus />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="size-7"
            aria-label={`Juntar mais um ${produto.nome}`}
            disabled={quantidade >= QUANTIDADE_MAXIMA}
            onClick={() => dispatch(incrementarQuantidade(id))}
          >
            <Plus />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="size-7"
            aria-label={`Remover ${produto.nome}`}
            onClick={() => dispatch(removerDoCarrinho(id))}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </li>
  )
}

function ConteudoCarrinho() {
  const { itens, total } = useCarrinho()
  const dispatch = useAppDispatch()

  if (itens.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 text-muted-foreground">
        <p className="text-sm font-bold">Carrinho vazio</p>
        <Frown className="text-yellow-600 dark:text-yellow-400/40" aria-hidden />
      </div>
    )
  }

  return (
    <>
      <ul className="item_scroll min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
        {itens.map((item) => (
          <Linha key={item.id} item={item} />
        ))}
      </ul>
      <div className="flex justify-between text-sm font-semibold">
        <span>Total</span>
        <span>{FormatCurrency(total)}</span>
      </div>
      <BotaoPrincipal className="w-full" onClick={() => dispatch(abrirModal('pedido'))}>
        Finalizar o pedido
      </BotaoPrincipal>
    </>
  )
}

/** Coluna fixa à direita, em ecrãs grandes. */
export function CarrinhoLateral() {
  return (
    <section
      aria-label="Carrinho"
      className="fixed top-24 right-6 bottom-6 hidden w-[20%] flex-col gap-4 rounded-xl border bg-card p-4 lg:flex"
    >
      <h2 className="font-medium">O seu pedido</h2>
      <ConteudoCarrinho />
    </section>
  )
}

/** Gaveta, em telemóveis e tablets. */
export function CarrinhoGaveta() {
  const aberto = useAppSelector((state) => state.modal.aberto === 'carrinho')
  const dispatch = useAppDispatch()

  return (
    <Sheet open={aberto} onOpenChange={(abrir) => !abrir && dispatch(fecharModal())}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>O seu pedido</SheetTitle>
          <SheetDescription>Confirme os produtos antes de finalizar.</SheetDescription>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col gap-4 px-4 pb-6">
          <ConteudoCarrinho />
        </div>
      </SheetContent>
    </Sheet>
  )
}
