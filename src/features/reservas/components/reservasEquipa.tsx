'use client'

import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { ACarregar, Aviso, Button, Confirmacao, ErroAoCarregar } from '@/shared/components'
import { formatarDataHora } from '@/shared/utils/formatarData'
import { useCancelarReserva, useReservasByStatus } from '../hooks/useReservas'
import type { Reserva, StatusReserva } from '../types/reserva'
import { ESTADO_RESERVA } from '../utils/estados'
import { CardReserva } from './cardReserva'

const FILTROS: StatusReserva[] = ['ATIVA', 'FINALIZADA', 'CANCELADA']

export function ReservasEquipa() {
  const [status, setStatus] = useState<StatusReserva>('ATIVA')
  const { data: reservas, isPending, error, refetch } = useReservasByStatus(status)
  const cancelar = useCancelarReserva()
  const [aCancelar, setACancelar] = useState<Reserva | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {FILTROS.map((opcao) => (
          <Button
            key={opcao}
            size="sm"
            variant={opcao === status ? 'default' : 'outline'}
            aria-pressed={opcao === status}
            onClick={() => setStatus(opcao)}
          >
            {ESTADO_RESERVA[opcao].texto}s
          </Button>
        ))}
      </div>

      {isPending ? (
        <ACarregar />
      ) : error ? (
        <ErroAoCarregar erro={error} repetir={refetch} />
      ) : reservas.length === 0 ? (
        <Aviso icon={Calendar} titulo="Sem reservas" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reservas.map((reserva) => (
            <CardReserva
              key={reserva.id}
              reserva={reserva}
              aCancelar={cancelar.isPending && cancelar.variables === reserva.id}
              onCancelar={() => setACancelar(reserva)}
            />
          ))}
        </div>
      )}

      <Confirmacao
        aberta={!!aCancelar}
        titulo="Cancelar a reserva?"
        descricao={
          aCancelar
            ? `Mesa ${aCancelar.mesa.numero}, ${formatarDataHora(aCancelar.dataHora)}. O cliente não é avisado automaticamente: contacte-o por telefone.`
            : ''
        }
        accao="Cancelar reserva"
        onFechar={() => setACancelar(null)}
        onConfirmar={() => aCancelar && cancelar.mutate(aCancelar.id)}
      />
    </div>
  )
}
