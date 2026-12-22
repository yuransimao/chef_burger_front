'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { io } from 'socket.io-client'
import { toast } from 'sonner'
import { useAuth } from '@/features/auth'
import { API_URL } from '@/shared/config/api'
import { obterToken, renovarSessao } from '@/shared/lib/axios'
import type { PedidoEvento } from '../types/pedido'
import { ESTADO_PEDIDO } from '../utils/estados'
import { PEDIDO_KEYS } from './usePedidos'

const ESPERA_MAXIMA = 30_000

/** Recebe as mudanças dos pedidos sem recarregar a página. Usar uma só vez. */
export function useTempoReal() {
  const { cliente, daEquipa } = useAuth()
  const queryClient = useQueryClient()
  const clienteId = cliente?.id

  useEffect(() => {
    if (!clienteId) return

    let espera = 1_000
    let temporizador: ReturnType<typeof setTimeout> | undefined
    const socket = io(API_URL, {
      transports: ['websocket'],
      auth: (enviar) => enviar({ token: obterToken() }),
    })
    const actualizar = () => queryClient.invalidateQueries({ queryKey: PEDIDO_KEYS.all })

    // O servidor desliga quando o token expira: é preciso um novo para voltar.
    const religar = () => {
      temporizador = setTimeout(async () => {
        try {
          const { cliente: actual } = await renovarSessao()
          if (actual) socket.connect()
        } catch {
          religar()
        }
      }, espera)
      espera = Math.min(espera * 2, ESPERA_MAXIMA)
    }

    socket.on('sessao-aceite', () => {
      espera = 1_000
      // Pode ter havido mudanças enquanto a ligação esteve em baixo.
      void actualizar()
    })
    socket.on('disconnect', (motivo) => {
      if (motivo === 'io server disconnect') religar()
    })
    socket.on('pedido-update', ({ type, data }: PedidoEvento) => {
      void actualizar()
      if (type === 'PEDIDO_CREATED') {
        if (daEquipa) toast.info(`Novo pedido #${data.id} de ${data.cliente.nome}`)
      } else if (data.clienteId === clienteId) {
        toast.info(`O seu pedido #${data.id} mudou para: ${ESTADO_PEDIDO[data.status].texto}`)
      }
    })

    return () => {
      clearTimeout(temporizador)
      socket.disconnect()
    }
  }, [clienteId, daEquipa, queryClient])
}
