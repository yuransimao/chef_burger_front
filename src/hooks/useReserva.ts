import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { StatusReserva } from '@/interface/reserva.interface'
import { mensagemErro } from '@/lib/axios'
import { reservaService, type HorarioMesa } from '@/services/reservaService'
import { useAuth } from './useAuth'

const RESERVA_KEYS = {
  all: ['reservas'] as const,
  minhas: ['reservas', 'minhas'] as const,
  byStatus: (status: StatusReserva) => ['reservas', 'estado', status] as const,
  disponibilidade: (horario: HorarioMesa | null) =>
    ['reservas', 'disponibilidade', horario] as const,
}

export function useMinhasReservas() {
  const { cliente } = useAuth()
  return useQuery({
    queryKey: RESERVA_KEYS.minhas,
    queryFn: reservaService.getMinhasReservas,
    enabled: !!cliente,
  })
}

export const useReservasByStatus = (status: StatusReserva) =>
  useQuery({
    queryKey: RESERVA_KEYS.byStatus(status),
    queryFn: () => reservaService.listar(status),
    refetchInterval: 60_000,
  })

export const useDisponibilidade = (horario: HorarioMesa | null) =>
  useQuery({
    queryKey: RESERVA_KEYS.disponibilidade(horario),
    queryFn: () => reservaService.verificarDisponibilidade(horario!),
    enabled: !!horario,
    staleTime: 10_000,
  })

export function useCriarReserva() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: reservaService.criarReserva,
    onSuccess: (reserva) => toast.success(`Mesa ${reserva.mesa.numero} reservada`),
    onError: (erro) => toast.error(mensagemErro(erro, 'Não foi possível criar a reserva')),
    onSettled: () => queryClient.invalidateQueries({ queryKey: RESERVA_KEYS.all }),
  })
}

export function useCancelarReserva() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: reservaService.cancelarReserva,
    onSuccess: () => toast.success('Reserva cancelada'),
    onError: (erro) => toast.error(mensagemErro(erro, 'Não foi possível cancelar a reserva')),
    onSettled: () => queryClient.invalidateQueries({ queryKey: RESERVA_KEYS.all }),
  })
}
