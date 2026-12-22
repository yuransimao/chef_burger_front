import axios, { type InternalAxiosRequestConfig } from 'axios'
import type { Cliente } from '@/shared/types/cliente'

export interface Sessao {
  accessToken: string | null
  cliente: Cliente | null
}

export const api = axios.create({ baseURL: '/api' })

// O token de acesso dura 15 minutos e fica só em memória. A sessão longa está
// num cookie httpOnly, a que o JavaScript da página não tem acesso.
let accessToken: string | null = null
let renovacao: Promise<Sessao> | null = null
let aoMudarSessao: (sessao: Sessao) => void = () => {}

export const obterToken = () => accessToken

export function definirSessao(sessao: Sessao) {
  accessToken = sessao.accessToken
  aoMudarSessao(sessao)
}

export const terminarSessao = () => definirSessao({ accessToken: null, cliente: null })

export function observarSessao(observador: (sessao: Sessao) => void) {
  aoMudarSessao = observador
}

/** Pedidos simultâneos partilham a mesma renovação. */
export function renovarSessao(): Promise<Sessao> {
  renovacao ??= axios
    .post<Sessao>('/api/auth/renovar')
    .then(({ data }) => {
      definirSessao(data)
      return data
    })
    .finally(() => {
      renovacao = null
    })
  return renovacao
}

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

type ConfigRepetivel = InternalAxiosRequestConfig & { repetido?: boolean }

api.interceptors.response.use(undefined, async (erro: unknown) => {
  if (!axios.isAxiosError(erro) || erro.response?.status !== 401) throw erro

  const config = erro.config as ConfigRepetivel | undefined
  // Nas rotas de autenticação, 401 significa credenciais erradas.
  if (!config || config.repetido || config.url?.startsWith('/auth/')) throw erro

  const { accessToken: novo } = await renovarSessao()
  if (!novo) throw erro
  return api({ ...config, repetido: true } as ConfigRepetivel)
})

/** Mensagem do backend, se existir, ou um texto que explique a falha de rede. */
export function mensagemErro(erro: unknown, alternativa: string): string {
  if (!axios.isAxiosError(erro)) return alternativa
  if (!erro.response) return 'Sem ligação ao servidor. Verifique a sua internet.'
  const mensagem: unknown = erro.response.data?.message
  if (erro.response.status >= 500) return alternativa
  if (Array.isArray(mensagem)) return String(mensagem[0])
  return typeof mensagem === 'string' ? mensagem : alternativa
}
