'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { observarSessao, renovarSessao } from '@/shared/lib/axios'
import { contaMudou } from '@/shared/store/eventos'
import { useAppDispatch } from '@/store/hooks'
import { definirCliente } from '../store/authSlice'

/** Recupera a sessão ao abrir o site e mantém o estado em dia. Usar uma só vez. */
export function useSessao() {
  const dispatch = useAppDispatch()
  const queryClient = useQueryClient()

  useEffect(() => {
    let anterior: number | null = null

    observarSessao(({ cliente }) => {
      // Ao sair ou trocar de conta, não podem ficar dados da pessoa anterior.
      if (anterior !== null && anterior !== cliente?.id) {
        queryClient.clear()
        dispatch(contaMudou())
      }
      anterior = cliente?.id ?? null
      dispatch(definirCliente(cliente))
    })
    renovarSessao().catch(() => dispatch(definirCliente(null)))

    return () => observarSessao(() => {})
  }, [dispatch, queryClient])
}
