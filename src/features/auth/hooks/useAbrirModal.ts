'use client'

import { abrirModal, type Modal } from '@/shared/store/modalSlice'
import { useAppDispatch } from '@/store/hooks'
import { useAuth } from './useAuth'

/** Abre a janela pedida ou, se for um visitante, o aviso de login. */
export function useAbrirModal() {
  const dispatch = useAppDispatch()
  const { cliente } = useAuth()
  return (modal: Modal) => dispatch(abrirModal(cliente ? modal : 'login'))
}
