import { api } from '@/shared/lib/axios'
import type { EstadoLeitura, ListaNotificacoes } from '../types/notificacao'

export const notificacaoService = {
  async listar(estado: EstadoLeitura, page: number, limit: number): Promise<ListaNotificacoes> {
    const { data } = await api.get<ListaNotificacoes>('/notificacoes', {
      params: { estado, page, limit },
    })
    return data
  },

  marcarLida: (id: number) => api.put(`/notificacoes/${id}/lida`),

  marcarTodasLidas: () => api.put('/notificacoes/lidas'),
}
