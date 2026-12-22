'use client'

import { useState } from 'react'
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  ACarregar, Button, Card, ErroAoCarregar, RequerLogin, Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/components'
import { ESTADO_PEDIDO, ESTADO_RESERVA } from '@/helps/estados'
import { FormatCurrency } from '@/helps/formatCurrency'
import { mensagemErro } from '@/lib/axios'
import { relatorioService, type ExportacaoDto } from '@/services/relatorioService'
import { GraficoVendas } from '../_components/graficoVendas'

const PERIODOS = [7, 30, 90, 365]

const EXPORTACOES: (Omit<ExportacaoDto, 'dias'> & { titulo: string })[] = [
  { titulo: 'Pedidos (CSV)', tipo: 'pedidos', formato: 'csv' },
  { titulo: 'Pedidos (JSON)', tipo: 'pedidos', formato: 'json' },
  { titulo: 'Reservas (CSV)', tipo: 'reservas', formato: 'csv' },
  { titulo: 'Reservas (JSON)', tipo: 'reservas', formato: 'json' },
]

function Indicador({ titulo, valor }: { titulo: string; valor: string | number }) {
  return (
    <Card className="gap-1 p-4">
      <span className="text-sm text-muted-foreground">{titulo}</span>
      <span className="text-2xl font-semibold">{valor}</span>
    </Card>
  )
}

const somar = (contagens: Record<string, number>) =>
  Object.values(contagens).reduce((soma, valor) => soma + valor, 0)

function Contagens({ titulo, linhas }: { titulo: string; linhas: [string, number][] }) {
  return (
    <Card className="gap-3 p-5 text-sm">
      <h2 className="font-semibold">{titulo}</h2>
      <dl className="space-y-1">
        {linhas.map(([nome, valor]) => (
          <div key={nome} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{nome}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

function Relatorios() {
  const [dias, setDias] = useState(30)
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['relatorios', dias],
    queryFn: () => relatorioService.resumo(dias),
    placeholderData: keepPreviousData,
    staleTime: 0,
  })
  const exportar = useMutation({
    mutationFn: relatorioService.exportar,
    onError: (erro) => toast.error(mensagemErro(erro, 'Não foi possível exportar')),
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <Select value={String(dias)} onValueChange={(valor) => setDias(Number(valor))}>
          <SelectTrigger aria-label="Período" className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PERIODOS.map((periodo) => (
              <SelectItem key={periodo} value={String(periodo)}>
                Últimos {periodo} dias
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {EXPORTACOES.map(({ titulo, ...dto }) => (
          <Button
            key={titulo}
            variant="outline"
            disabled={exportar.isPending}
            onClick={() => exportar.mutate({ ...dto, dias })}
          >
            {titulo}
          </Button>
        ))}
      </div>

      {isPending ? (
        <ACarregar />
      ) : error ? (
        <ErroAoCarregar erro={error} repetir={refetch} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Indicador titulo="Vendas entregues" valor={FormatCurrency(data.vendas)} />
            <Indicador titulo="Pedidos" valor={somar(data.pedidosPorEstado)} />
            <Indicador titulo="Reservas" valor={somar(data.reservasPorEstado)} />
            <Indicador
              titulo="Tempo médio até à entrega"
              valor={
                data.tempoMedioMinutos === null
                  ? '—'
                  : `${Math.max(1, Math.round(data.tempoMedioMinutos))} min`
              }
            />
          </div>
          <Card className="gap-4 p-5">
            <h2 className="font-semibold">Vendas entregues por dia</h2>
            <GraficoVendas dias={data.dias} porDia={data.porDia} />
          </Card>
          <div className="grid gap-4 lg:grid-cols-3">
            <Contagens
              titulo="Mais vendidos"
              linhas={data.maisVendidos.map(({ nome, quantidade }) => [nome, quantidade])}
            />
            <Contagens
              titulo="Pedidos por estado"
              linhas={Object.entries(ESTADO_PEDIDO).map(([estado, { texto }]) => [
                texto,
                data.pedidosPorEstado[estado as keyof typeof ESTADO_PEDIDO] ?? 0,
              ])}
            />
            <Contagens
              titulo="Reservas por estado"
              linhas={Object.entries(ESTADO_RESERVA).map(([estado, { texto }]) => [
                texto,
                data.reservasPorEstado[estado as keyof typeof ESTADO_RESERVA] ?? 0,
              ])}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default function PaginaRelatorios() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <Relatorios />
    </RequerLogin>
  )
}
