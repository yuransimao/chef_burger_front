'use client'

import { useRouter } from 'next/navigation'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { mensagemErro } from '@/shared/lib/axios'
import { notificacaoService } from '../services/notificacaoService'
import type { EstadoLeitura, Notificacao } from '../types/notificacao'

export const NOTIFICACAO_KEYS = {
  all: ['notificacoes'] as const,
  lista: (estado: EstadoLeitura, page: number, limit: number) =>
    ['notificacoes', estado, page, limit] as const,
}

export const useNotificacoes = (estado: EstadoLeitura, page: number, limit: number) =>
  useQuery({
    queryKey: NOTIFICACAO_KEYS.lista(estado, page, limit),
    queryFn: () => notificacaoService.listar(estado, page, limit),
    placeholderData: keepPreviousData,
  })

/** Marca a notificação como lida e abre a página a que ela diz respeito. */
export function useAbrirNotificacao() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const marcar = useMutation({
    mutationFn: notificacaoService.marcarLida,
    onSettled: () => queryClient.invalidateQueries({ queryKey: NOTIFICACAO_KEYS.all }),
  })

  return ({ id, lidaEm, destino }: Notificacao) => {
    if (!lidaEm) marcar.mutate(id)
    router.push(destino)
  }
}

export function useMarcarTodasLidas() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: notificacaoService.marcarTodasLidas,
    onError: (erro) =>
      toast.error(mensagemErro(erro, 'Não foi possível marcar as notificações como lidas')),
    onSettled: () => queryClient.invalidateQueries({ queryKey: NOTIFICACAO_KEYS.all }),
  })
}
