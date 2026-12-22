'use client'

import { useAppSelector } from '@/store/hooks'

export function useCarrinho() {
  const itens = useAppSelector((state) => state.carrinho.itens)
  return {
    itens,
    quantidade: itens.reduce((soma, item) => soma + item.quantidade, 0),
    total: itens.reduce((soma, item) => soma + Number(item.produto.preco) * item.quantidade, 0),
  }
}
