'use client'

import { useAbrirModal, useAuth } from '@/features/auth'
import { adicionarAoCarrinho } from '@/features/carrinho'
import { useAppDispatch } from '@/store/hooks'
import type { Produto } from '../types/produto'
import { useFavoritos } from './useFavoritos'

/** Favorito e carrinho de um produto. Aos visitantes, pede para entrarem. */
export function useAcoesProduto({ id, nome, preco }: Pick<Produto, 'id' | 'nome' | 'preco'>) {
  const dispatch = useAppDispatch()
  const { cliente } = useAuth()
  const abrirModal = useAbrirModal()
  const { ids, alternar } = useFavoritos()

  return {
    favorito: ids.includes(id),
    alternarFavorito: () => (cliente ? alternar(id) : abrirModal('login')),
    adicionar: () =>
      cliente ? dispatch(adicionarAoCarrinho({ id, nome, preco })) : abrirModal('login'),
  }
}
