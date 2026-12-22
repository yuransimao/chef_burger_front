'use client'

import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/features/auth'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { produtoService } from '../services/produtoService'
import { mudarFavorito } from '../store/favoritosSlice'

const SEM_FAVORITOS: number[] = []

export function useFavoritos() {
  const { cliente } = useAuth()
  const dispatch = useAppDispatch()
  const ids = useAppSelector((state) =>
    cliente ? (state.favoritos[cliente.id]?.ids ?? SEM_FAVORITOS) : SEM_FAVORITOS,
  )

  return {
    ids,
    alternar: (produtoId: number) => {
      if (!cliente) return
      const favorito = !ids.includes(produtoId)
      dispatch(mudarFavorito({ clienteId: cliente.id, produtoId, favorito }))
    },
  }
}

/** O cardápio completo, para mostrar os favoritos com o preço e o estado actuais. */
export const useTodosProdutos = () =>
  useQuery({
    queryKey: ['produtos', 'todos'],
    queryFn: produtoService.getTodos,
  })
