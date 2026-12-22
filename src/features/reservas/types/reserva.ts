export type StatusReserva = 'ATIVA' | 'CANCELADA' | 'FINALIZADA'

export interface Reserva {
  id: number
  dataHora: string
  duracao: number
  numerosPessoas: number
  observacoes: string | null
  status: StatusReserva
  criadoEm: string
  clienteId: number
  mesaId: number
  cliente?: { id: number; nome: string; telefone: string | null }
  mesa: { id: number; numero: number; capacidade: number }
}

export interface CreateReservaDto {
  mesaId: number
  dataHora: string
  duracao: number
  observacoes?: string
}
