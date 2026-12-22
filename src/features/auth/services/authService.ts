import { api, definirSessao, type Sessao, terminarSessao } from '@/shared/lib/axios'

export interface RegistoDto {
  nome: string
  email: string
  telefone: string
  endereco: string
  senha: string
}

export type LoginDto = Pick<RegistoDto, 'email' | 'senha'>

async function iniciar(pedido: Promise<{ data: Sessao }>) {
  const { data } = await pedido
  definirSessao(data)
}

export const authService = {
  registar: (dto: RegistoDto) => iniciar(api.post<Sessao>('/auth/registo', dto)),

  entrar: (dto: LoginDto) => iniciar(api.post<Sessao>('/auth/login', dto)),

  async sair() {
    await api.post('/auth/sair')
    terminarSessao()
  },
}
