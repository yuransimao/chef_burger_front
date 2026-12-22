import { Calendar, Clock, Loader2, MessageSquare, User, Users } from 'lucide-react'
import { ESTADO_RESERVA } from '@/helps/estados'
import { formatarDataCurta, formatarDataHora } from '@/helps/formatarData'
import { formatarDuracao } from '@/helps/formatarDuracao'
import { aindaNaoComecou } from '@/helps/reservas'
import type { Reserva } from '@/interface/reserva.interface'
import { Etiqueta } from './estados'
import { Button, Card } from './ui'

interface CardReservaProps {
  reserva: Reserva
  aCancelar: boolean
  onCancelar: () => void
}

export function CardReserva({ reserva, aCancelar, onCancelar }: CardReservaProps) {
  const { cliente, mesa } = reserva
  return (
    <Card className="gap-3 p-5 text-sm [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-red-400">
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold">Mesa {mesa.numero}</span>
        <Etiqueta {...ESTADO_RESERVA[reserva.status]} />
      </div>
      {cliente && (
        <p className="flex items-center gap-2">
          <User aria-hidden /> {cliente.nome}
          {cliente.telefone && ` · ${cliente.telefone}`}
        </p>
      )}
      <p className="flex items-center gap-2">
        <Calendar aria-hidden /> {formatarDataHora(reserva.dataHora)}
      </p>
      <p className="flex items-center gap-2">
        <Clock aria-hidden /> {formatarDuracao(reserva.duracao)}
      </p>
      <p className="flex items-center gap-2">
        <Users aria-hidden /> {reserva.numerosPessoas} pessoas
      </p>
      {reserva.observacoes && (
        <p className="flex items-start gap-2 break-words">
          <MessageSquare aria-hidden /> {reserva.observacoes}
        </p>
      )}
      <div className="mt-auto flex min-h-8 items-center justify-between gap-2 border-t pt-3">
        <span className="text-xs text-muted-foreground">
          Criada em {formatarDataCurta(reserva.criadoEm)}
        </span>
        {reserva.status === 'ATIVA' && aindaNaoComecou(reserva) && (
          <Button size="sm" variant="outline" disabled={aCancelar} onClick={onCancelar}>
            {aCancelar && <Loader2 className="animate-spin" />}
            Cancelar
          </Button>
        )}
      </div>
    </Card>
  )
}
