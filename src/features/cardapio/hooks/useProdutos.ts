'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { produtoService } from '../services/produtoService'
import type { ProdutoFilters } from '../types/produto'

const POR_PAGINA = 12

export const useProdutos = (page: number, filters: ProdutoFilters) =>
  useQuery({
    queryKey: ['produtos', 'menu', page, filters],
    queryFn: () => produtoService.getProdutos(page, POR_PAGINA, filters),
    placeholderData: keepPreviousData,
  })
