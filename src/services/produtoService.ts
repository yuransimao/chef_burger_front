import { api } from '@/lib/axios'
import type {
  PaginatedResponse, Produto, ProdutoDto, ProdutoFilters,
} from '@/interface/produto.interface'

export const produtoService = {
  async getProdutos(
    page: number,
    limit: number,
    filters: ProdutoFilters,
  ): Promise<PaginatedResponse<Produto>> {
    const { data } = await api.get<PaginatedResponse<Produto>>('/produtos', {
      params: { page, limit, ...filters },
    })
    return data
  },

  /** Para a gestão: inclui os produtos de categorias inactivas. */
  async listar(page: number, search: string): Promise<PaginatedResponse<Produto>> {
    const { data } = await api.get<PaginatedResponse<Produto>>('/produtos/gestao', {
      params: { page, limit: 20, search: search || undefined },
    })
    return data
  },

  guardar: (dto: ProdutoDto, id?: number) =>
    id ? api.put(`/produtos/${id}`, dto) : api.post('/produtos', dto),
}
