import { api } from '@/lib/axios'
import type { CreateReservaDto, Reserva, StatusReserva } from '@/interface/reserva.interface'

export interface HorarioMesa {
  mesaId: number
  dataHora: string
  duracao: number
}

export const reservaService = {
  async criarReserva(dto: CreateReservaDto): Promise<Reserva> {
    const { data } = await api.post<Reserva>('/reservas', dto)
    return data
  },

  async getMinhasReservas(): Promise<Reserva[]> {
    const { data } = await api.get<Reserva[]>('/reservas/minhas')
    return data
  },

  async listar(status: StatusReserva): Promise<Reserva[]> {
    const { data } = await api.get<Reserva[]>('/reservas', { params: { status } })
    return data
  },

  async verificarDisponibilidade(params: HorarioMesa): Promise<{ disponivel: boolean }> {
    const { data } = await api.get<{ disponivel: boolean }>('/reservas/disponibilidade', { params })
    return data
  },

  async cancelarReserva(id: number): Promise<Reserva> {
    const { data } = await api.put<Reserva>(`/reservas/${id}/cancelar`)
    return data
  },
}
