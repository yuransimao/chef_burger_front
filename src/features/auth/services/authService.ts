import { api, definirSessao, type Sessao, terminarSessao } from '@/shared/lib/axios'

export interface RegistoDto {
  nome: string
  email: string
  telefone: string
  endereco: string
  senha: string
}

export interface NovaSenhaDto {
  token: string
  novaSenha: string
}

export type LoginDto = Pick<RegistoDto, 'email' | 'senha'>

async function iniciar(pedido: Promise<{ data: Sessao }>) {
  const { data } = await pedido
  definirSessao(data)
}

export const authService = {
  registar: (dto: RegistoDto) => iniciar(api.post<Sessao>('/auth/registo', dto)),

  entrar: (dto: LoginDto) => iniciar(api.post<Sessao>('/auth/login', dto)),

  recuperar: (email: string) => api.post('/auth/recuperar', { email }),

  /** O backend termina todas as sessões da conta, incluindo a deste navegador. */
  async definirNovaSenha(dto: NovaSenhaDto) {
    await api.post('/auth/nova-senha', dto)
    terminarSessao()
  },

  async sair() {
    await api.post('/auth/sair')
    terminarSessao()
  },
}
