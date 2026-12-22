'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { io } from 'socket.io-client'
import { toast } from 'sonner'
import { useAuth } from '@/features/auth'
import { NOTIFICACAO_KEYS, type Notificacao } from '@/features/notificacoes'
import { PEDIDO_KEYS } from '@/features/pedidos'
import { API_URL } from '@/shared/config/api'
import { obterToken, renovarSessao } from '@/shared/lib/axios'

const ESPERA_MAXIMA = 30_000

/** Recebe pedidos e notificações sem recarregar a página. Usar uma só vez. */
export function useTempoReal() {
  const { cliente } = useAuth()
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
    const actualizar = (queryKey: readonly string[]) =>
      void queryClient.invalidateQueries({ queryKey })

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
      actualizar(PEDIDO_KEYS.all)
      actualizar(NOTIFICACAO_KEYS.all)
    })
    socket.on('disconnect', (motivo) => {
      if (motivo === 'io server disconnect') religar()
    })
    socket.on('pedido-update', () => actualizar(PEDIDO_KEYS.all))
    socket.on('notificacao', ({ titulo, texto }: Notificacao) => {
      actualizar(NOTIFICACAO_KEYS.all)
      toast.info(titulo, { description: texto })
    })

    return () => {
      clearTimeout(temporizador)
      socket.disconnect()
    }
  }, [clienteId, queryClient])
}
