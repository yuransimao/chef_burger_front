export interface Mesa {
  id: number
  numero: number
  capacidade: number
  localizacao: string | null
  ativo: boolean
  criadoEm: string
}

export interface MesaDto {
  numero: number
  capacidade: number
  localizacao?: string
  ativo?: boolean
}
