import type { Produto } from './produto.interface'

export type StatusPedido = 'PENDENTE' | 'EM_PREPARO' | 'PRONTO' | 'ENTREGUE' | 'CANCELADO'

export interface ItemPedido {
  id: number
  quantidade: number
  preco: string
  produto: { id: number; nome: string }
}

export interface ItemCarrinho {
  id: number
  produto: Pick<Produto, 'id' | 'nome' | 'preco'>
  quantidade: number
}

export interface Pedido {
  id: number
  clienteId: number
  mesaId: number | null
  status: StatusPedido
  dataHora: string
  preparoEm: string | null
  prontoEm: string | null
  entregueEm: string | null
  canceladoEm: string | null
  total: string
  observacoes: string | null
  cliente: { id: number; nome: string; telefone: string | null }
  mesa: { id: number; numero: number } | null
  itens: ItemPedido[]
}

/** O total não é enviado: é calculado pelo servidor com os preços actuais. */
export interface CreatePedidoDto {
  mesaId?: number
  observacoes?: string
  itens: { produtoId: number; quantidade: number }[]
}

export interface PedidoEvento {
  type: 'PEDIDO_CREATED' | 'PEDIDO_STATUS_CHANGED'
  data: Pedido
}
