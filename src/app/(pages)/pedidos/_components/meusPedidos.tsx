'use client'

import { useMemo, useState } from 'react'
import {
  flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useReactTable,
  type SortingState,
} from '@tanstack/react-table'
import { BookCheck } from 'lucide-react'
import {
  ACarregar, Aviso, Button, Confirmacao, ErroAoCarregar, Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components'
import { ESTADO_PEDIDO } from '@/helps/estados'
import { filtrarPedidos, type FiltroData, type FiltroEstado } from '@/helps/filtrarPedidos'
import { useCancelarPedido, useMeusPedidos } from '@/hooks'
import type { Pedido } from '@/interface/order.interface'
import { criarColunas } from './colunas'
import { DetalhesPedido } from './detalhesPedido'

const SEM_PEDIDOS: Pedido[] = []

export function MeusPedidos() {
  const { data: pedidos = SEM_PEDIDOS, isPending, error, refetch } = useMeusPedidos()
  const cancelar = useCancelarPedido()
  const [sorting, setSorting] = useState<SortingState>([{ id: 'dataHora', desc: true }])
  const [estado, setEstado] = useState<FiltroEstado>('todos')
  const [data, setData] = useState<FiltroData>('todos')
  const [detalhesId, setDetalhesId] = useState<number | null>(null)
  const [aCancelar, setACancelar] = useState<Pedido | null>(null)

  const filtrados = useMemo(() => filtrarPedidos(pedidos, estado, data), [pedidos, estado, data])
  const colunas = useMemo(
    () => criarColunas({ onDetalhes: ({ id }) => setDetalhesId(id), onCancelar: setACancelar }),
    [],
  )
  // Pelo id, para a janela acompanhar as mudanças de estado em tempo real.
  const detalhes = pedidos.find(({ id }) => id === detalhesId)

  // eslint-disable-next-line react-hooks/incompatible-library -- a tabela não é memorizada
  const table = useReactTable({
    data: filtrados,
    columns: colunas,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    autoResetPageIndex: false,
  })

  if (isPending) return <ACarregar />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />

  const linhas = table.getRowModel().rows

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Os meus pedidos</h1>
        <div className="flex gap-3">
          <Select
            value={estado}
            onValueChange={(valor) => {
              setEstado(valor as FiltroEstado)
              table.setPageIndex(0)
            }}
          >
            <SelectTrigger aria-label="Filtrar por estado" className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os estados</SelectItem>
              {Object.entries(ESTADO_PEDIDO).map(([valor, { texto }]) => (
                <SelectItem key={valor} value={valor}>
                  {texto}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={data}
            onValueChange={(valor) => {
              setData(valor as FiltroData)
              table.setPageIndex(0)
            }}
          >
            <SelectTrigger aria-label="Filtrar por data" className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas as datas</SelectItem>
              <SelectItem value="hoje">Hoje</SelectItem>
              <SelectItem value="semana">Última semana</SelectItem>
              <SelectItem value="mes">Último mês</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {linhas.length === 0 ? (
        <Aviso
          icon={BookCheck}
          titulo={pedidos.length === 0 ? 'Ainda não fez pedidos' : 'Nenhum pedido com estes filtros'}
        />
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((grupo) => (
                <TableRow key={grupo.id}>
                  {grupo.headers.map((header) => (
                    <TableHead key={header.id}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {linhas.map((linha) => (
                <TableRow key={linha.id}>
                  {linha.getVisibleCells().map((celula) => (
                    <TableCell key={celula.id}>
                      {flexRender(celula.column.columnDef.cell, celula.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {table.getPageCount() > 1 && (
        <div className="flex items-center justify-end gap-3 text-sm">
          <Button
            variant="outline"
            size="sm"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Anterior
          </Button>
          <span>
            Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Próximo
          </Button>
        </div>
      )}

      {detalhes && <DetalhesPedido pedido={detalhes} onFechar={() => setDetalhesId(null)} />}
      <Confirmacao
        aberta={!!aCancelar}
        titulo={`Cancelar o pedido #${aCancelar?.id ?? ''}?`}
        descricao="Só é possível enquanto a cozinha não começar a prepará-lo."
        accao="Cancelar pedido"
        onFechar={() => setACancelar(null)}
        onConfirmar={() => aCancelar && cancelar.mutate(aCancelar.id)}
      />
    </div>
  )
}
