'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useAuth } from '@/features/auth'
import { mensagemErro } from '@/shared/lib/axios'
import { pedidoService } from '../services/pedidoService'
import type { StatusPedido } from '../types/pedido'
import { ESTADO_PEDIDO } from '../utils/estados'

export const PEDIDO_KEYS = {
  all: ['pedidos'] as const,
  meusPedidos: ['pedidos', 'meus'] as const,
  byStatus: (status: StatusPedido) => ['pedidos', 'estado', status] as const,
}

function useMutacaoPedido<T, R>(
  mutationFn: (dados: T) => Promise<R>,
  sucesso: (resultado: R) => string,
  falha: string,
) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: (resultado) => toast.success(sucesso(resultado)),
    onError: (erro) => toast.error(mensagemErro(erro, falha)),
    // Também depois de um erro: a lista no ecrã pode estar desactualizada.
    onSettled: () => queryClient.invalidateQueries({ queryKey: PEDIDO_KEYS.all }),
  })
}

export const useCreatePedido = () =>
  useMutacaoPedido(
    pedidoService.createPedido,
    (pedido) => `Pedido #${pedido.id} enviado para a cozinha`,
    'Não foi possível enviar o pedido',
  )

export const useCancelarPedido = () =>
  useMutacaoPedido(
    pedidoService.cancelar,
    (pedido) => `Pedido #${pedido.id} cancelado`,
    'Não foi possível cancelar o pedido',
  )

export const useUpdateStatusPedido = () =>
  useMutacaoPedido(
    pedidoService.updateStatusPedido,
    (pedido) => `Pedido #${pedido.id}: ${ESTADO_PEDIDO[pedido.status].texto}`,
    'Não foi possível mudar o estado do pedido',
  )

export function useMeusPedidos() {
  const { cliente } = useAuth()
  return useQuery({
    queryKey: PEDIDO_KEYS.meusPedidos,
    queryFn: pedidoService.getMeusPedidos,
    enabled: !!cliente,
  })
}

export const usePedidosByStatus = (status: StatusPedido) =>
  useQuery({
    queryKey: PEDIDO_KEYS.byStatus(status),
    queryFn: () => pedidoService.getPedidosByStatus(status),
  })
