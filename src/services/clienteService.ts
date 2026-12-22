import { api } from '@/lib/axios'
import type { Cliente, Papel } from '@/interface/cliente.interface'

export const clienteService = {
  async listar(pesquisa: string): Promise<Cliente[]> {
    const { data } = await api.get<Cliente[]>('/clientes', {
      params: { pesquisa: pesquisa || undefined },
    })
    return data
  },

  async mudarPapel({ id, papel }: { id: number; papel: Papel }): Promise<Cliente> {
    const { data } = await api.put<Cliente>(`/clientes/${id}/papel`, { papel })
    return data
  },
}
