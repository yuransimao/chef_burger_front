'use client'

import { useQuery } from '@tanstack/react-query'
import { categoriaService } from '../services/categoriaService'

export const useCategoriasAtivas = () =>
  useQuery({
    queryKey: ['categorias', 'ativas'],
    queryFn: categoriaService.getCategoriasAtivas,
    staleTime: 5 * 60 * 1000,
  })
