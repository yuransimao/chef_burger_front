'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { FormatCurrency } from '@/helps/formatCurrency'
import { reservaEmCurso } from '@/helps/reservas'
import { campos } from '@/helps/validacao'
import {
  useAppDispatch, useAppSelector, useCarrinho, useCreatePedido, useMinhasReservas,
} from '@/hooks'
import type { Mesa } from '@/interface/mesa.interface'
import { limparCarrinho } from '@/store/carrinho'
import { fecharModal } from '@/store/modalSlice'
import { BotaoPrincipal } from './botaoPrincipal'
import { Campo } from './campo'
import { ACarregar } from './estados'
import { SelectMesa } from './selectMesa'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, Form } from './ui'

const schema = z.object({
  mesa: z.string().min(1, 'Selecione uma mesa'),
  observacoes: campos.observacoes,
})

function FormPedido({ mesaReservada }: { mesaReservada?: Pick<Mesa, 'id' | 'numero'> }) {
  const { itens, total } = useCarrinho()
  const criarPedido = useCreatePedido()
  const dispatch = useAppDispatch()
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { mesa: mesaReservada ? String(mesaReservada.id) : '', observacoes: '' },
  })

  const enviar = form.handleSubmit(({ mesa, observacoes }) =>
    criarPedido.mutate(
      {
        mesaId: Number(mesa),
        observacoes: observacoes || undefined,
        itens: itens.map(({ id, quantidade }) => ({ produtoId: id, quantidade })),
      },
      {
        // Se o pedido falhar, o carrinho fica como estava para tentar de novo.
        onSuccess: () => {
          dispatch(limparCarrinho())
          dispatch(fecharModal())
          router.push('/pedidos')
        },
      },
    ),
  )

  return (
    <Form {...form}>
      <form onSubmit={enviar} className="space-y-5">
        {mesaReservada ? (
          <p className="rounded-md bg-muted p-3 text-sm">
            O pedido vai para a mesa {mesaReservada.numero}, da sua reserva a decorrer.
          </p>
        ) : (
          <SelectMesa control={form.control} name="mesa" />
        )}
        <Campo
          multilinha
          control={form.control}
          name="observacoes"
          label="Observações (opcional)"
          placeholder="Ex.: sem cebola"
        />
        <div className="flex justify-between text-sm font-semibold">
          <span>Total</span>
          <span>{FormatCurrency(total)}</span>
        </div>
        <BotaoPrincipal
          type="submit"
          className="w-full"
          aCarregar={criarPedido.isPending}
          disabled={itens.length === 0}
        >
          Concluir o pedido
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

export function DialogPedido() {
  const aberto = useAppSelector((state) => state.modal.aberto === 'pedido')
  const dispatch = useAppDispatch()
  const { data: reservas, isLoading } = useMinhasReservas()

  return (
    <Dialog open={aberto} onOpenChange={(abrir) => !abrir && dispatch(fecharModal())}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Finalizar o pedido</DialogTitle>
          <DialogDescription>Diga-nos em que mesa está.</DialogDescription>
        </DialogHeader>
        {isLoading ? <ACarregar /> : <FormPedido mesaReservada={reservaEmCurso(reservas)?.mesa} />}
      </DialogContent>
    </Dialog>
  )
}
