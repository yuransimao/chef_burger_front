import { api } from '@/shared/lib/axios'
import type { Categoria, CategoriaDto } from '../types/categoria'

export const categoriaService = {
  async getCategoriasAtivas(): Promise<Categoria[]> {
    const { data } = await api.get<Categoria[]>('/categorias/ativas')
    return data
  },

  async listar(): Promise<Categoria[]> {
    const { data } = await api.get<Categoria[]>('/categorias')
    return data
  },

  guardar: (dto: CategoriaDto, id?: number) =>
    id ? api.put(`/categorias/${id}`, dto) : api.post('/categorias', dto),
}
