import { api, definirSessao, type Sessao } from '@/lib/axios'
import type { Cliente } from '@/interface/cliente.interface'

export interface RegistoDto {
  nome: string
  email: string
  telefone: string
  endereco: string
  senha: string
}

export type LoginDto = Pick<RegistoDto, 'email' | 'senha'>
export type PerfilDto = Pick<RegistoDto, 'nome' | 'telefone' | 'endereco'>

async function iniciar(pedido: Promise<{ data: Sessao }>) {
  const { data } = await pedido
  definirSessao(data)
}

const terminar = () => definirSessao({ accessToken: null, cliente: null })

export const authService = {
  registar: (dto: RegistoDto) => iniciar(api.post<Sessao>('/auth/registo', dto)),

  entrar: (dto: LoginDto) => iniciar(api.post<Sessao>('/auth/login', dto)),

  async sair() {
    await api.post('/auth/sair')
    terminar()
  },

  async actualizarPerfil(dto: PerfilDto): Promise<Cliente> {
    const { data } = await api.put<Cliente>('/clientes/me', dto)
    return data
  },

  mudarSenha: (dto: { senhaActual: string; novaSenha: string }) =>
    iniciar(api.put<Sessao>('/clientes/me/senha', dto)),

  async eliminarConta(senha: string) {
    await api.post('/clientes/me/eliminar', { senha })
    terminar()
  },
}
