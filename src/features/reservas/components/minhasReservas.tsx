'use client'

import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { useAbrirModal } from '@/features/auth'
import { ACarregar, Aviso, BotaoPrincipal, Confirmacao, ErroAoCarregar } from '@/shared/components'
import { formatarDataHora } from '@/shared/utils/formatarData'
import { useCancelarReserva, useMinhasReservas } from '../hooks/useReservas'
import type { Reserva } from '../types/reserva'
import { CardReserva } from './cardReserva'

export function MinhasReservas() {
  const { data: reservas, isPending, error, refetch } = useMinhasReservas()
  const cancelar = useCancelarReserva()
  const abrirModal = useAbrirModal()
  const [aCancelar, setACancelar] = useState<Reserva | null>(null)

  if (isPending) return <ACarregar />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">As minhas reservas</h1>
        <BotaoPrincipal onClick={() => abrirModal('reserva')}>Fazer reserva</BotaoPrincipal>
      </div>

      {reservas.length === 0 ? (
        <Aviso icon={Calendar} titulo="Ainda não tem reservas" />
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
            ? `Mesa ${aCancelar.mesa.numero}, ${formatarDataHora(aCancelar.dataHora)}. A mesa fica livre para outra pessoa.`
            : ''
        }
        accao="Cancelar reserva"
        onFechar={() => setACancelar(null)}
        onConfirmar={() => aCancelar && cancelar.mutate(aCancelar.id)}
      />
    </div>
  )
}
