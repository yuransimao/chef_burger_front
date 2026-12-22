'use client'

import { useQuery } from '@tanstack/react-query'
import { mesaService } from '../services/mesaService'

export const useMesasDisponiveis = () =>
  useQuery({
    queryKey: ['mesas', 'disponiveis'],
    queryFn: mesaService.getMesasDisponiveis,
  })
