'use client'

import { useState } from 'react'
import { BellOff, CheckCheck } from 'lucide-react'
import {
  ACarregar, Aviso, Button, ErroAoCarregar, Paginacao, Tabs, TabsContent, TabsList, TabsTrigger,
} from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import {
  useAbrirNotificacao, useMarcarTodasLidas, useNotificacoes,
} from '../hooks/useNotificacoes'
import type { EstadoLeitura } from '../types/notificacao'
import { ConteudoNotificacao } from './conteudoNotificacao'

const POR_PAGINA = 20

const SEPARADORES: { estado: EstadoLeitura; titulo: string; vazio: string }[] = [
  { estado: 'todas', titulo: 'Todas', vazio: 'Ainda não tem notificações' },
  { estado: 'nao-lidas', titulo: 'Não lidas', vazio: 'Está tudo lido' },
  { estado: 'lidas', titulo: 'Lidas', vazio: 'Ainda não leu nenhuma notificação' },
]

function Lista({ estado, vazio }: { estado: EstadoLeitura; vazio: string }) {
  const [pagina, setPagina] = useState(1)
  const { data, error, isPending, refetch } = useNotificacoes(estado, pagina, POR_PAGINA)
  const abrir = useAbrirNotificacao()

  if (isPending) return <ACarregar />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />

  // Ao marcar como lidas, a última página pode deixar de existir.
  const { totalPages } = data.pagination
  if (totalPages > 0 && pagina > totalPages) setPagina(totalPages)

  if (data.data.length === 0) return <Aviso icon={BellOff} titulo={vazio} />

  return (
    <>
      <ul className="divide-y rounded-md border">
        {data.data.map((notificacao) => (
          <li key={notificacao.id}>
            <button
              type="button"
              onClick={() => abrir(notificacao)}
              className={cn(
                'w-full p-4 transition-colors hover:bg-muted/50',
                !notificacao.lidaEm && 'bg-red-500/5',
              )}
            >
              <ConteudoNotificacao notificacao={notificacao} />
            </button>
          </li>
        ))}
      </ul>
      <Paginacao pagination={data.pagination} onMudar={setPagina} />
    </>
  )
}

export function MinhasNotificacoes() {
  const { data } = useNotificacoes('todas', 1, POR_PAGINA)
  const marcarTodas = useMarcarTodasLidas()
  const porLer = data?.porLer ?? 0

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Notificações</h1>
        <Button
          variant="outline"
          disabled={porLer === 0 || marcarTodas.isPending}
          onClick={() => marcarTodas.mutate()}
        >
          <CheckCheck />
          Marcar todas como lidas
        </Button>
      </div>
      <Tabs defaultValue="todas">
        <TabsList aria-label="Filtrar notificações">
          {SEPARADORES.map(({ estado, titulo }) => (
            <TabsTrigger key={estado} value={estado}>
              {titulo}
              {estado === 'nao-lidas' && porLer > 0 && ` (${porLer})`}
            </TabsTrigger>
          ))}
        </TabsList>
        {SEPARADORES.map(({ estado, vazio }) => (
          <TabsContent key={estado} value={estado}>
            <Lista estado={estado} vazio={vazio} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
