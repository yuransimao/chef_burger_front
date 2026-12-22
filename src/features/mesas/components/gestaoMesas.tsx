'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import {
  ACarregar, BotaoPrincipal, Campo, ErroAoCarregar, Form, Gestao, Interruptor, Tabela, useGuardar,
} from '@/shared/components'
import { mesaService } from '../services/mesaService'
import type { Mesa } from '../types/mesa'

const inteiro = (maximo: number) =>
  z.coerce
    .number<string>()
    .int('Indique um número inteiro')
    .min(1, 'Mínimo 1')
    .max(maximo, `Máximo ${maximo}`)

const schema = z.object({
  numero: inteiro(999),
  capacidade: inteiro(50),
  localizacao: z.string().trim().max(50, 'Máximo de 50 caracteres'),
  ativo: z.boolean(),
})

function FormMesa({ mesa, fechar }: { mesa?: Mesa; fechar: () => void }) {
  const guardar = useGuardar('mesas', mesaService.guardar, mesa?.id, fechar)
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      numero: String(mesa?.numero ?? ''),
      capacidade: String(mesa?.capacidade ?? ''),
      localizacao: mesa?.localizacao ?? '',
      ativo: mesa?.ativo ?? true,
    },
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((dados) => guardar.mutate(dados))} className="space-y-4">
        <Campo
          control={form.control}
          name="numero"
          label="Número"
          placeholder="Ex.: 12"
          inputMode="numeric"
        />
        <Campo
          control={form.control}
          name="capacidade"
          label="Lugares"
          placeholder="Ex.: 4"
          inputMode="numeric"
        />
        <Campo
          control={form.control}
          name="localizacao"
          label="Localização (opcional)"
          placeholder="Ex.: esplanada"
        />
        <Interruptor control={form.control} name="ativo" label="Disponível para reservas e pedidos" />
        <BotaoPrincipal type="submit" className="w-full" aCarregar={guardar.isPending}>
          Guardar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

function ListaMesas({ editar }: { editar: (mesa: Mesa) => void }) {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['mesas', 'gestao'],
    queryFn: mesaService.listar,
  })
  if (isPending) return <ACarregar />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />

  return (
    <Tabela
      registos={data}
      nome={(mesa) => `mesa ${mesa.numero}`}
      onEditar={editar}
      colunas={[
        { titulo: 'Mesa', valor: (mesa) => mesa.numero },
        { titulo: 'Lugares', valor: (mesa) => mesa.capacidade },
        { titulo: 'Localização', valor: (mesa) => mesa.localizacao ?? '—' },
        { titulo: 'Estado', valor: (mesa) => (mesa.ativo ? 'Activa' : 'Inactiva') },
      ]}
    />
  )
}

export function GestaoMesas() {
  return (
    <Gestao<Mesa>
      novo="Nova mesa"
      lista={(editar) => <ListaMesas editar={editar} />}
      formulario={(mesa, fechar) => <FormMesa mesa={mesa} fechar={fechar} />}
    />
  )
}
