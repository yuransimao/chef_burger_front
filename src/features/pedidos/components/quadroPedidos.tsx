'use client'

import { useState } from 'react'
import { ClipboardList } from 'lucide-react'
import {
  ACarregar, Aviso, BotaoPrincipal, Button, Card, Confirmacao, ErroAoCarregar,
} from '@/shared/components'
import { FormatCurrency } from '@/shared/utils/formatCurrency'
import { formatarDataCurta } from '@/shared/utils/formatarData'
import { usePedidosByStatus, useUpdateStatusPedido } from '../hooks/usePedidos'
import type { Pedido, StatusPedido } from '../types/pedido'
import { ESTADO_PEDIDO } from '../utils/estados'

const SEGUINTE: Partial<Record<StatusPedido, { status: StatusPedido; accao: string }>> = {
  PENDENTE: { status: 'EM_PREPARO', accao: 'Começar a preparar' },
  EM_PREPARO: { status: 'PRONTO', accao: 'Marcar como pronto' },
  PRONTO: { status: 'ENTREGUE', accao: 'Marcar como entregue' },
}

const EM_CURSO: StatusPedido[] = ['PENDENTE', 'EM_PREPARO', 'PRONTO']
const TERMINADOS: StatusPedido[] = ['ENTREGUE', 'CANCELADO']

function CartaoPedido({ pedido }: { pedido: Pedido }) {
  const mudar = useUpdateStatusPedido()
  const [aCancelar, setACancelar] = useState(false)
  const seguinte = SEGUINTE[pedido.status]

  return (
    <Card className="gap-3 p-4 text-sm">
      <div className="flex justify-between gap-2 font-semibold">
        <span>
          #{pedido.id} · {pedido.mesa ? `Mesa ${pedido.mesa.numero}` : 'Sem mesa'}
        </span>
        <span>{FormatCurrency(pedido.total)}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        {pedido.cliente.nome}
        {pedido.cliente.telefone && ` · ${pedido.cliente.telefone}`}
        <br />
        {formatarDataCurta(pedido.dataHora)}
      </p>
      <ul>
        {pedido.itens.map((item) => (
          <li key={item.id}>
            {item.quantidade}x {item.produto.nome}
          </li>
        ))}
      </ul>
      {pedido.observacoes && (
        <p className="rounded bg-muted p-2 text-xs break-words">{pedido.observacoes}</p>
      )}
      {seguinte && (
        <BotaoPrincipal
          aCarregar={mudar.isPending}
          onClick={() => mudar.mutate({ id: pedido.id, status: seguinte.status })}
        >
          {seguinte.accao}
        </BotaoPrincipal>
      )}
      {pedido.status === 'PENDENTE' && (
        <>
          <Button variant="ghost" size="sm" onClick={() => setACancelar(true)}>
            Cancelar pedido
          </Button>
          <Confirmacao
            aberta={aCancelar}
            titulo={`Cancelar o pedido #${pedido.id}?`}
            descricao={`${pedido.cliente.nome} vai ser avisado.`}
            accao="Cancelar pedido"
            onFechar={() => setACancelar(false)}
            onConfirmar={() => mudar.mutate({ id: pedido.id, status: 'CANCELADO' })}
          />
        </>
      )}
    </Card>
  )
}

function Coluna({ status }: { status: StatusPedido }) {
  const { data: pedidos, isPending, error, refetch } = usePedidosByStatus(status)

  return (
    <section className="space-y-3">
      <h2 className="font-semibold">
        {ESTADO_PEDIDO[status].texto}
        {pedidos && <span className="text-muted-foreground"> ({pedidos.length})</span>}
      </h2>
      {isPending ? (
        <ACarregar />
      ) : error ? (
        <ErroAoCarregar erro={error} repetir={refetch} />
      ) : pedidos.length === 0 ? (
        <Aviso icon={ClipboardList} titulo="Sem pedidos" />
      ) : (
        pedidos.map((pedido) => <CartaoPedido key={pedido.id} pedido={pedido} />)
      )}
    </section>
  )
}

export function QuadroPedidos() {
  const [terminados, setTerminados] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant={terminados ? 'outline' : 'default'}
          aria-pressed={!terminados}
          onClick={() => setTerminados(false)}
        >
          Em curso
        </Button>
        <Button
          size="sm"
          variant={terminados ? 'default' : 'outline'}
          aria-pressed={terminados}
          onClick={() => setTerminados(true)}
        >
          Terminados
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {(terminados ? TERMINADOS : EM_CURSO).map((status) => (
          <Coluna key={status} status={status} />
        ))}
      </div>
    </div>
  )
}
