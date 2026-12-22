import { api } from '@/shared/lib/axios'
import type { PaginatedResponse } from '@/shared/types/paginacao'
import type { Produto, ProdutoDto, ProdutoFilters } from '../types/produto'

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

  async getProduto(id: number): Promise<Produto> {
    const { data } = await api.get<Produto>(`/produtos/${id}`)
    return data
  },

  async getDestaques(): Promise<Produto[]> {
    const { data } = await api.get<Produto[]>('/produtos/destaques')
    return data
  },

  async getTodos(): Promise<Produto[]> {
    const produtos: Produto[] = []
    let pagina = 1
    let haMais = true
    while (haMais) {
      const { data, pagination } = await produtoService.getProdutos(pagina, 100, {})
      produtos.push(...data)
      haMais = pagination.hasNext
      pagina += 1
    }
    return produtos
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
