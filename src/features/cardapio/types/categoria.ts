export interface Categoria {
  id: number
  nome: string
  descricao: string | null
  ativo: boolean
  criadoEm: string
  imageUrl: string
}

export interface CategoriaDto {
  nome: string
  descricao?: string
  imageUrl: string
  ativo?: boolean
}
