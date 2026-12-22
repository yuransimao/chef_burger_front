import { formatDistanceToNow } from 'date-fns'
import { pt } from 'date-fns/locale'
import { BookCheck, CalendarDays, Heart, type LucideIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import type { Notificacao } from '../types/notificacao'

const ICONES: Record<Notificacao['tipo'], LucideIcon> = {
  PEDIDO: BookCheck,
  RESERVA: CalendarDays,
  FAVORITO: Heart,
}

/** Ícone, texto e hora. As que estão por ler têm um ponto vermelho. */
export function ConteudoNotificacao({ notificacao }: { notificacao: Notificacao }) {
  const { tipo, titulo, texto, criadaEm, lidaEm } = notificacao
  const Icone = ICONES[tipo]

  return (
    <span className="flex w-full items-start gap-3 text-left">
      <Icone className="mt-0.5 size-4 shrink-0 text-destaque" aria-hidden />
      <span className="min-w-0 flex-1 space-y-0.5">
        <span className={cn('block text-sm', !lidaEm && 'font-semibold')}>{titulo}</span>
        <span className="block text-xs break-words text-muted-foreground">{texto}</span>
        <time dateTime={criadaEm} className="block text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(criadaEm), { addSuffix: true, locale: pt })}
        </time>
      </span>
      {!lidaEm && (
        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-red-600">
          <span className="sr-only">Não lida</span>
        </span>
      )}
    </span>
  )
}
