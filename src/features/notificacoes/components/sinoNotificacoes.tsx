'use client'

import Link from 'next/link'
import { Bell } from 'lucide-react'
import { useAuth } from '@/features/auth'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components'
import { useAbrirNotificacao, useNotificacoes } from '../hooks/useNotificacoes'
import { ConteudoNotificacao } from './conteudoNotificacao'

const NO_SUBMENU = 4

function Sino() {
  const { data, isError } = useNotificacoes('todas', 1, NO_SUBMENU)
  const abrir = useAbrirNotificacao()
  const porLer = data?.porLer ?? 0

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={porLer ? `Notificações, ${porLer} por ler` : 'Notificações'}
        className="relative rounded-sm bg-card p-3 transition hover:brightness-125"
      >
        <Bell size={18} aria-hidden />
        {porLer > 0 && (
          <span
            aria-hidden
            className="absolute -top-1 -right-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs leading-5 text-white"
          >
            {porLer > 99 ? '99+' : porLer}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)]">
        <DropdownMenuLabel>Notificações</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {!data || data.data.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-muted-foreground">
            {isError
              ? 'Não foi possível carregar.'
              : data
                ? 'Ainda não tem notificações.'
                : 'A carregar...'}
          </p>
        ) : (
          data.data.map((notificacao) => (
            <DropdownMenuItem key={notificacao.id} onSelect={() => abrir(notificacao)}>
              <ConteudoNotificacao notificacao={notificacao} />
            </DropdownMenuItem>
          ))
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/notificacoes" className="justify-center font-semibold text-red-400">
            Ver todas
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function SinoNotificacoes() {
  const { cliente } = useAuth()
  return cliente && <Sino />
}
