import type { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'
import { Button, Etiqueta } from '@/components'
import { ESTADO_PEDIDO } from '@/helps/estados'
import { formatarDataCurta } from '@/helps/formatarData'
import { FormatCurrency } from '@/helps/formatCurrency'
import type { Pedido } from '@/interface/order.interface'

interface Accoes {
  onDetalhes: (pedido: Pedido) => void
  onCancelar: (pedido: Pedido) => void
}

export const criarColunas = ({ onDetalhes, onCancelar }: Accoes): ColumnDef<Pedido>[] => [
  {
    accessorKey: 'id',
    header: 'Pedido',
    cell: ({ row }) => <span className="font-medium">#{row.original.id}</span>,
  },
  {
    accessorKey: 'dataHora',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="-ml-3"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      >
        Data e hora
        <ArrowUpDown aria-hidden />
      </Button>
    ),
    cell: ({ row }) => formatarDataCurta(row.original.dataHora),
  },
  {
    accessorKey: 'status',
    header: 'Estado',
    cell: ({ row }) => <Etiqueta {...ESTADO_PEDIDO[row.original.status]} />,
  },
  {
    id: 'mesa',
    header: 'Mesa',
    cell: ({ row }) => row.original.mesa?.numero ?? '—',
  },
  {
    id: 'itens',
    header: 'Itens',
    cell: ({ row }) => (
      <span className="block max-w-56 truncate">
        {row.original.itens.map((item) => `${item.quantidade}x ${item.produto.nome}`).join(', ')}
      </span>
    ),
  },
  {
    id: 'total',
    header: 'Total',
    cell: ({ row }) => FormatCurrency(row.original.total),
  },
  {
    id: 'accoes',
    header: () => <span className="sr-only">Acções</span>,
    cell: ({ row: { original: pedido } }) => (
      <div className="flex justify-end gap-2">
        {pedido.status === 'PENDENTE' && (
          <Button size="sm" variant="ghost" className="text-red-400" onClick={() => onCancelar(pedido)}>
            Cancelar
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={() => onDetalhes(pedido)}>
          Ver detalhes
        </Button>
      </div>
    ),
  },
]
