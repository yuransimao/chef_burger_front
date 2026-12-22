import { api, definirSessao, type Sessao, terminarSessao } from '@/shared/lib/axios'
import type { Cliente } from '@/shared/types/cliente'

export interface PerfilDto {
  nome: string
  telefone: string
  endereco: string
}

export const perfilService = {
  async actualizar(dto: PerfilDto): Promise<Cliente> {
    const { data } = await api.put<Cliente>('/clientes/me', dto)
    return data
  },

  /** As outras sessões terminam; esta continua com um token novo. */
  async mudarSenha(dto: { senhaActual: string; novaSenha: string }) {
    const { data } = await api.put<Sessao>('/clientes/me/senha', dto)
    definirSessao(data)
  },

  async eliminarConta(senha: string) {
    await api.post('/clientes/me/eliminar', { senha })
    terminarSessao()
  },
}
