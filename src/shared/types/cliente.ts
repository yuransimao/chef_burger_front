export type Papel = 'CLIENTE' | 'FUNCIONARIO' | 'GESTOR'

export interface Cliente {
  id: number
  nome: string
  email: string
  telefone: string | null
  endereco: string | null
  papel: Papel
  criadoEm: string
}
