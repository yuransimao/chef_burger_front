'use client'

import { useState } from 'react'
import { eachDayOfInterval, format, parseISO, subDays } from 'date-fns'
import { FormatCurrency } from '@/helps/formatCurrency'
import type { Resumo } from '@/interface/relatorio.interface'

const compacto = new Intl.NumberFormat('pt-AO', { notation: 'compact', maximumFractionDigits: 1 })

/** Arredonda para cima até 1, 2, 2,5 ou 5 vezes uma potência de 10. */
function tectoDoEixo(valor: number) {
  const potencia = 10 ** Math.floor(Math.log10(valor || 1))
  return ([1, 2, 2.5, 5, 10].find((passo) => passo * potencia >= valor) ?? 10) * potencia
}

/** A API só devolve os dias com pedidos; os restantes contam como zero. */
function preencherDias({ dias, porDia }: Pick<Resumo, 'dias' | 'porDia'>) {
  const valores = new Map(porDia.map((ponto) => [ponto.dia, ponto]))
  const hoje = new Date()
  return eachDayOfInterval({ start: subDays(hoje, dias), end: hoje }).map((data) => {
    const dia = format(data, 'yyyy-MM-dd')
    return valores.get(dia) ?? { dia, pedidos: 0, total: 0 }
  })
}

const legivel = (dia: string) => format(parseISO(dia), 'dd/MM')

export function GraficoVendas({ dias, porDia }: Pick<Resumo, 'dias' | 'porDia'>) {
  const [activo, setActivo] = useState<number | null>(null)
  const pontos = preencherDias({ dias, porDia })
  const maximo = Math.max(...pontos.map(({ total }) => total))

  if (maximo === 0) {
    return <p className="text-sm text-muted-foreground">Ainda não há vendas entregues neste período.</p>
  }

  const tecto = tectoDoEixo(maximo)
  const escolhido = activo === null ? undefined : pontos[activo]

  return (
    <div>
      <p aria-live="polite" className="mb-2 min-h-5 text-sm">
        {escolhido ? (
          <>
            <span className="text-muted-foreground">{legivel(escolhido.dia)}: </span>
            {FormatCurrency(escolhido.total)} · {escolhido.pedidos} pedidos
          </>
        ) : (
          <span className="text-muted-foreground">Passe sobre uma barra para ver o dia.</span>
        )}
      </p>
      <div className="flex gap-2 text-xs text-muted-foreground" aria-hidden>
        <div className="flex h-48 flex-col justify-between text-right">
          <span>{compacto.format(tecto)}</span>
          <span>{compacto.format(tecto / 2)}</span>
          <span>0</span>
        </div>
        <div className="min-w-0 flex-1">
          <div
            className="relative flex h-48 border-b"
            onPointerLeave={() => setActivo(null)}
          >
            <span className="absolute inset-x-0 top-0 border-t border-border/60" />
            <span className="absolute inset-x-0 top-1/2 border-t border-border/60" />
            {pontos.map(({ dia, total }, indice) => (
              <div
                key={dia}
                className="relative flex h-full min-w-0 flex-1 items-end justify-center px-px"
                onPointerEnter={() => setActivo(indice)}
                onPointerDown={() => setActivo(indice)}
              >
                {total > 0 && (
                  <span
                    className="w-full max-w-6 rounded-t bg-red-500"
                    style={{
                      height: `${(total / tecto) * 100}%`,
                      minHeight: 2,
                      opacity: activo === null || activo === indice ? 1 : 0.5,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-1 flex justify-between">
            <span>{legivel(pontos[0].dia)}</span>
            <span>{legivel(pontos[Math.floor(pontos.length / 2)].dia)}</span>
            <span>{legivel(pontos[pontos.length - 1].dia)}</span>
          </div>
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Ver em tabela</summary>
        <table className="mt-2 w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-1 font-medium">Dia</th>
              <th className="font-medium">Pedidos</th>
              <th className="font-medium">Vendas</th>
            </tr>
          </thead>
          <tbody>
            {porDia.map((ponto) => (
              <tr key={ponto.dia}>
                <td className="py-1">{legivel(ponto.dia)}</td>
                <td>{ponto.pedidos}</td>
                <td>{FormatCurrency(ponto.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  )
}
