import { api } from '@/lib/axios'
import type { Mesa, MesaDto } from '@/interface/mesa.interface'

export const mesaService = {
  async getMesasDisponiveis(): Promise<Mesa[]> {
    const { data } = await api.get<Mesa[]>('/mesas/disponiveis')
    return data
  },

  async listar(): Promise<Mesa[]> {
    const { data } = await api.get<Mesa[]>('/mesas')
    return data
  },

  guardar: (dto: MesaDto, id?: number) =>
    id ? api.put(`/mesas/${id}`, dto) : api.post('/mesas', dto),
}
