'use client'

import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/features/auth'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { produtoService } from '../services/produtoService'
import { alternarFavorito } from '../store/favoritosSlice'

const SEM_FAVORITOS: number[] = []

export function useFavoritos() {
  const { cliente } = useAuth()
  const dispatch = useAppDispatch()
  const ids = useAppSelector((state) =>
    cliente ? (state.favoritos[cliente.id] ?? SEM_FAVORITOS) : SEM_FAVORITOS,
  )

  return {
    ids,
    alternar: (produtoId: number) => {
      if (cliente) dispatch(alternarFavorito({ clienteId: cliente.id, produtoId }))
    },
  }
}

/** O cardápio completo, para mostrar os favoritos com o preço e o estado actuais. */
export const useTodosProdutos = () =>
  useQuery({
    queryKey: ['produtos', 'todos'],
    queryFn: produtoService.getTodos,
  })
