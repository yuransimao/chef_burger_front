'use client'

import { useEffect, useRef } from 'react'
import { isAxiosError } from 'axios'
import { useAuth } from '@/features/auth'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { favoritoService } from '../services/favoritoService'
import { confirmarFavorito, receberFavoritos } from '../store/favoritosSlice'

/** O servidor recusou o pedido: repeti-lo daria o mesmo resultado. */
const recusado = (erro: unknown) =>
  isAxiosError(erro) && [400, 404].includes(erro.response?.status ?? 0)

/**
 * Mantém os favoritos deste navegador iguais aos da conta. As mudanças feitas
 * sem ligação ficam pendentes e seguem quando ela voltar. Usar uma só vez.
 */
export function useSincronizarFavoritos() {
  const clienteId = useAuth().cliente?.id
  const dispatch = useAppDispatch()
  const pendentes = useAppSelector((state) =>
    clienteId ? state.favoritos[clienteId]?.pendentes : undefined,
  )

  const fila = useRef(Promise.resolve())

  // Envia uma mudança de cada vez, para chegarem ao servidor por ordem; ao ser confirmada, o efeito trata a seguinte.
  useEffect(() => {
    const [proxima] = Object.entries(pendentes ?? {})
    if (!clienteId || !proxima) return

    let activo = true
    const mudanca = { clienteId, produtoId: Number(proxima[0]), favorito: proxima[1] }
    const enviar = async () => {
      if (!activo) return
      try {
        await favoritoService.enviar(mudanca.produtoId, mudanca.favorito)
      } catch (erro) {
        if (!recusado(erro)) return
      }
      dispatch(confirmarFavorito(mudanca))
    }
    const juntarAFila = () => {
      fila.current = fila.current.then(enviar)
    }
    juntarAFila()
    window.addEventListener('online', juntarAFila)

    return () => {
      activo = false
      window.removeEventListener('online', juntarAFila)
    }
  }, [clienteId, pendentes, dispatch])

  // Ao entrar e ao voltar ao separador, recebe o que mudou noutros dispositivos.
  useEffect(() => {
    if (!clienteId) return
    let activo = true
    const receber = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const ids = await favoritoService.listar()
        if (activo) dispatch(receberFavoritos({ clienteId, ids }))
      } catch {
        // Sem ligação, continuam a valer os que estão guardados no navegador.
      }
    }
    void receber()
    document.addEventListener('visibilitychange', receber)

    return () => {
      activo = false
      document.removeEventListener('visibilitychange', receber)
    }
  }, [clienteId, dispatch])
}
