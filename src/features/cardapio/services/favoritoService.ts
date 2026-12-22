import { api } from '@/shared/lib/axios'

export const favoritoService = {
  async listar(): Promise<number[]> {
    const { data } = await api.get<number[]>('/favoritos')
    return data
  },

  enviar: (produtoId: number, favorito: boolean) =>
    favorito ? api.put(`/favoritos/${produtoId}`) : api.delete(`/favoritos/${produtoId}`),
}
