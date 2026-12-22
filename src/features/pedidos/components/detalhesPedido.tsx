import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, Etiqueta,
} from '@/shared/components'
import { FormatCurrency } from '@/shared/utils/formatCurrency'
import { formatarDataCurta } from '@/shared/utils/formatarData'
import type { Pedido } from '../types/pedido'
import { ESTADO_PEDIDO } from '../utils/estados'

export function DetalhesPedido({ pedido, onFechar }: { pedido: Pedido; onFechar: () => void }) {
  const momentos = [
    ['Recebido', pedido.dataHora],
    ['Em preparo', pedido.preparoEm],
    ['Pronto', pedido.prontoEm],
    ['Entregue', pedido.entregueEm],
    ['Cancelado', pedido.canceladoEm],
  ] as const

  return (
    <Dialog open onOpenChange={(abrir) => !abrir && onFechar()}>
      <DialogContent className="max-h-[95svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            Pedido #{pedido.id} <Etiqueta {...ESTADO_PEDIDO[pedido.status]} />
          </DialogTitle>
          <DialogDescription>
            {pedido.mesa ? `Mesa ${pedido.mesa.numero}` : 'Sem mesa'}
          </DialogDescription>
        </DialogHeader>

        <ul className="space-y-2 text-sm">
          {pedido.itens.map((item) => (
            <li key={item.id} className="flex justify-between gap-4">
              <span>
                {item.quantidade}x {item.produto.nome}
              </span>
              <span>{FormatCurrency(Number(item.preco) * item.quantidade)}</span>
            </li>
          ))}
          <li className="flex justify-between border-t pt-2 font-semibold">
            <span>Total</span>
            <span>{FormatCurrency(pedido.total)}</span>
          </li>
        </ul>

        {pedido.observacoes && (
          <p className="rounded-md bg-muted p-3 text-sm break-words">{pedido.observacoes}</p>
        )}

        <dl className="space-y-1 text-sm">
          {momentos.map(
            ([nome, momento]) =>
              momento && (
                <div key={nome} className="flex justify-between text-muted-foreground">
                  <dt>{nome}</dt>
                  <dd>{formatarDataCurta(momento)}</dd>
                </div>
              ),
          )}
        </dl>
      </DialogContent>
    </Dialog>
  )
}
