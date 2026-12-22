export interface Produto {
  id: number
  nome: string
  descricao: string | null
  /** Valor decimal, enviado pela API como texto para não perder precisão. */
  preco: string
  disponivel: boolean
  categoria: { id: number; nome: string }
  categoriaId: number
  imageUrl: string
}

export interface ProdutoDto {
  nome: string
  descricao?: string
  preco: number
  categoriaId: number
  imageUrl: string
  disponivel?: boolean
}

export interface ProdutoFilters {
  search?: string
  categoriaId?: number
}
