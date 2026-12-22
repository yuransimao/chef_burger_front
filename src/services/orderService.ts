import { api } from '@/lib/axios'
import type { CreatePedidoDto, Pedido, StatusPedido } from '@/interface/order.interface'

export const pedidoService = {
  async createPedido(dto: CreatePedidoDto): Promise<Pedido> {
    const { data } = await api.post<Pedido>('/pedidos', dto)
    return data
  },

  async getMeusPedidos(): Promise<Pedido[]> {
    const { data } = await api.get<Pedido[]>('/pedidos/meus-pedidos')
    return data
  },

  async cancelar(id: number): Promise<Pedido> {
    const { data } = await api.put<Pedido>(`/pedidos/${id}/cancelar`)
    return data
  },

  async getPedidosByStatus(status: StatusPedido): Promise<Pedido[]> {
    const { data } = await api.get<Pedido[]>('/pedidos', { params: { status } })
    return data
  },

  async updateStatusPedido({ id, status }: { id: number; status: StatusPedido }): Promise<Pedido> {
    const { data } = await api.put<Pedido>(`/pedidos/${id}/status`, { status })
    return data
  },
}
